import { NextRequest, NextResponse } from "next/server";
import { getRanking, getTrending } from "@/lib/ranking";
import type { RankingPeriod } from "@/types/glossary";

export const runtime = "nodejs";
// 1時間キャッシュ(ISR相当)
export const revalidate = 3600;

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const period = (searchParams.get("period") ?? "weekly") as RankingPeriod;
  const limit = Math.min(Number(searchParams.get("limit") ?? 10), 50);
  const trending = searchParams.get("trending") === "true";

  if (!["daily", "weekly", "monthly"].includes(period)) {
    return NextResponse.json({ error: "INVALID_PERIOD" }, { status: 400 });
  }

  const rankings = trending ? getTrending(period, limit) : getRanking(period, limit);

  return NextResponse.json({
    period,
    aggregated_at: new Date().toISOString(),
    rankings,
  });
}
