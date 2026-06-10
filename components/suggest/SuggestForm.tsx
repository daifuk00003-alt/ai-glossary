"use client";

import { useState } from "react";
import Link from "next/link";
import type { GlossaryTerm, SuggestionType } from "@/types/glossary";
import { SUGGESTION_TYPES, BODY_MIN, BODY_MAX } from "@/lib/suggest";

export default function SuggestForm({ term }: { term: GlossaryTerm }) {
  const [type, setType] = useState<SuggestionType | "">("");
  const [bodyText, setBodyText] = useState("");
  const [contact, setContact] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const remaining = BODY_MAX - bodyText.length;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!type) {
      setError("提案の種類を選択してください。");
      return;
    }
    if (bodyText.trim().length < BODY_MIN) {
      setError(`提案内容は${BODY_MIN}文字以上で入力してください。`);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ term_slug: term.slug, type, body: bodyText, contact }),
      });
      const data = await res.json();
      if (data.success) setDone(true);
      else setError(data.message ?? "送信に失敗しました。");
    } catch {
      setError("通信エラーが発生しました。時間をおいて再度お試しください。");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-2xl border border-beginner/40 bg-beginner/5 p-8 text-center">
        <p className="text-4xl">✅</p>
        <h2 className="mt-4 text-xl font-bold text-text-primary">ご提案を受け付けました</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-text-muted">
          貴重なご意見をありがとうございます。内容を確認のうえ、用語の改善に反映いたします。
        </p>
        <Link
          href={`/glossary/${term.slug}`}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white"
        >
          「{term.name_ja}」のページに戻る →
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-border bg-surface p-6">
      <h2 className="text-lg font-bold text-text-primary">
        「{term.name_ja}」への改善提案
      </h2>

      {/* 種別 */}
      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-bold text-text-primary">
          提案の種類 <span className="text-advanced">*</span>
        </legend>
        <div className="space-y-2">
          {SUGGESTION_TYPES.map((t) => (
            <label
              key={t.value}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                type === t.value ? "border-accent bg-accent/5" : "border-border hover:bg-surface-hover"
              }`}
            >
              <input
                type="radio"
                name="type"
                value={t.value}
                checked={type === t.value}
                onChange={() => setType(t.value)}
                className="mt-0.5 accent-[var(--accent)]"
              />
              <span>
                <span className="block text-sm font-medium text-text-primary">{t.label}</span>
                <span className="block text-xs text-text-muted">{t.desc}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* 本文 */}
      <div className="mt-6">
        <label htmlFor="body" className="mb-2 block text-sm font-bold text-text-primary">
          提案内容 <span className="text-advanced">*</span>
          <span className="ml-2 font-normal text-text-muted">({BODY_MIN}〜{BODY_MAX}文字)</span>
        </label>
        <textarea
          id="body"
          value={bodyText}
          onChange={(e) => setBodyText(e.target.value.slice(0, BODY_MAX))}
          rows={6}
          placeholder="具体的な改善内容をご記入ください。例:「〜という表現は誤解を招きます。〜とすると正確です。」"
          className="w-full resize-none rounded-lg border border-border bg-bg p-3 text-sm text-text-primary outline-none focus:border-accent"
        />
        <p className={`mt-1 text-right text-xs ${remaining < 0 ? "text-advanced" : "text-text-muted"}`}>
          残り {remaining} 文字
        </p>
      </div>

      {/* 連絡先 */}
      <div className="mt-4">
        <label htmlFor="contact" className="mb-2 block text-sm font-bold text-text-primary">
          連絡先メール <span className="font-normal text-text-muted">(任意・返信が必要な場合)</span>
        </label>
        <input
          id="contact"
          type="email"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-lg border border-border bg-bg p-3 text-sm text-text-primary outline-none focus:border-accent"
        />
      </div>

      <div className="mt-4 space-y-1 text-xs text-text-muted">
        <p>※ 提案内容は管理者のみ確認します。</p>
        <p>※ 個人情報は、ご本人への返信以外に使用しません。</p>
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-advanced/10 p-3 text-sm text-advanced">{error}</p>
      )}

      <div className="mt-6 flex justify-end gap-3">
        <Link
          href={`/glossary/${term.slug}`}
          className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text-muted hover:text-text-primary"
        >
          キャンセル
        </Link>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity disabled:opacity-50"
        >
          {submitting ? "送信中..." : "提案を送信 →"}
        </button>
      </div>
    </form>
  );
}
