import { NextRequest, NextResponse } from "next/server";
import { validateSuggestion } from "@/lib/suggest";
import { getTerm } from "@/data/terms";
import type { SuggestionInput } from "@/types/glossary";

export const runtime = "nodejs";

// 簡易スパム対策: IP×用語 で 24h 3件まで
const submissions = new Map<string, { count: number; resetAt: number }>();
function checkSpam(ip: string, slug: string): boolean {
  const key = `${ip}::${slug}`;
  const now = Date.now();
  const entry = submissions.get(key);
  if (!entry || now > entry.resetAt) {
    submissions.set(key, { count: 1, resetAt: now + 24 * 60 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 3) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";

  let body: Partial<SuggestionInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, message: "リクエストが不正です。" }, { status: 400 });
  }

  const validation = validateSuggestion(body);
  if (!validation.ok) {
    return NextResponse.json({ success: false, message: validation.error }, { status: 400 });
  }

  if (!checkSpam(ip, body.term_slug!)) {
    return NextResponse.json(
      { success: false, message: "同じ用語への提案は24時間に3件までです。" },
      { status: 429 },
    );
  }

  const term = getTerm(body.term_slug!);

  // 管理者通知: Resend設定があればメール送信、なければサーバーログに記録。
  // (初期フェーズはDB保存の代わりにメール通知のみ)
  const notify = {
    term: term?.name_ja,
    slug: body.term_slug,
    type: body.type,
    body: body.body,
    contact: body.contact || "(なし)",
    at: new Date().toISOString(),
  };

  if (process.env.RESEND_API_KEY && process.env.SUGGEST_NOTIFY_EMAIL) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "AI用語辞典 <noreply@ai-glossary.example.com>",
          to: process.env.SUGGEST_NOTIFY_EMAIL,
          subject: `[修正提案] ${term?.name_ja}(${body.type})`,
          text: `用語: ${term?.name_ja}\nURL: ${process.env.NEXT_PUBLIC_SITE_URL}/glossary/${body.term_slug}\n種別: ${body.type}\n提案日時: ${notify.at}\n\n--- 提案内容 ---\n${body.body}\n\n連絡先: ${notify.contact}`,
        }),
      });
    } catch (err) {
      console.error("Resend error:", err);
    }
  } else {
    // フォールバック: サーバーログ
    console.log("[修正提案]", JSON.stringify(notify, null, 2));
  }

  return NextResponse.json({
    success: true,
    message: "ご提案ありがとうございます。内容を確認のうえ反映いたします。",
  });
}
