"use client";

import { useState } from "react";
import Link from "next/link";
import type { GlossaryTerm } from "@/types/glossary";
import { getCategory } from "@/data/categories";
import DifficultyBadge from "./DifficultyBadge";
import TermDescription from "./TermDescription";
import FuriganaText from "@/components/furigana/FuriganaText";
import FuriganaToggle from "@/components/furigana/FuriganaToggle";
import AddToMyGlossary from "@/components/my-glossary/AddToMyGlossary";
import ShareButtons from "./ShareButtons";

export default function TermDetailView({
  term,
  related,
}: {
  term: GlossaryTerm;
  related: GlossaryTerm[];
}) {
  const [furigana, setFurigana] = useState(false);

  return (
    <article>
      {/* ヘッダー */}
      <div className="mb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {term.category.map((catId) => {
            const cat = getCategory(catId);
            return cat ? (
              <Link
                key={catId}
                href={`/category/${catId}`}
                className="inline-flex items-center gap-1 rounded-md bg-surface px-2.5 py-1 text-xs text-text-muted transition-colors hover:text-accent"
              >
                {cat.icon} {cat.name}
              </Link>
            ) : null;
          })}
          <DifficultyBadge difficulty={term.difficulty} size="md" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          <FuriganaText text={term.name_ja} enabled={furigana} />
        </h1>
        <p className="mt-1 font-mono text-lg text-text-muted">{term.name_en}</p>
        <p className="mt-1 text-sm text-text-muted">読み: {term.reading}</p>
      </div>

      {/* ツールバー */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <FuriganaToggle enabled={furigana} onChange={setFurigana} />
        <AddToMyGlossary term={term} size="sm" />
        <Link
          href={`/graph?focus=${term.slug}`}
          className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-text-muted transition-colors hover:bg-surface-hover hover:text-text-primary"
        >
          🕸️ 関係グラフで見る
        </Link>
        <ShareButtons term={term} />
      </div>

      {/* 概要 */}
      <section className="mb-8 rounded-2xl border border-accent/30 bg-accent/5 p-6">
        <h2 className="mb-2 text-sm font-bold text-accent">概要</h2>
        <p className="text-lg leading-relaxed text-text-primary">
          <FuriganaText text={term.summary} enabled={furigana} />
        </p>
      </section>

      {/* 詳細説明 */}
      <section className="mb-8">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-text-primary">
          <span className="h-5 w-1 rounded-full bg-accent" />
          詳しい解説
        </h2>
        <div className="rounded-2xl border border-border bg-surface p-6">
          <TermDescription text={term.description} furigana={furigana} />
          <p className="mt-3 text-xs text-text-muted">
            💡 青い破線の用語にカーソルを合わせる(タップする)と、その場で簡単な説明が表示されます。
          </p>
        </div>
      </section>

      {/* 具体例 */}
      {term.examples.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-text-primary">
            <span className="h-5 w-1 rounded-full bg-beginner" />
            具体例・活用シーン
          </h2>
          <div className="space-y-3">
            {term.examples.map((ex, i) => (
              <div key={i} className="rounded-xl border border-border bg-surface p-5">
                <h3 className="mb-2 font-bold text-text-primary">{ex.title}</h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  <FuriganaText text={ex.body} enabled={furigana} />
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 関連用語 */}
      {related.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-text-primary">
            <span className="h-5 w-1 rounded-full bg-intermediate" />
            関連用語
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/glossary/${r.slug}`}
                className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 transition-all hover:border-accent/50"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-text-primary group-hover:text-accent">{r.name_ja}</p>
                  <p className="truncate text-xs text-text-muted">{r.summary}</p>
                </div>
                <DifficultyBadge difficulty={r.difficulty} />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* タグ */}
      {term.tags.length > 0 && (
        <section className="mb-8">
          <div className="flex flex-wrap gap-2">
            {term.tags.map((tag) => (
              <Link
                key={tag}
                href={`/search?q=${encodeURIComponent(tag)}`}
                className="rounded-full bg-surface px-3 py-1 text-xs text-text-muted transition-colors hover:text-accent"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 参考リンク */}
      {term.references.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-sm font-bold text-text-muted">参考リンク</h2>
          <ul className="space-y-2">
            {term.references.map((ref, i) => (
              <li key={i}>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                  {ref.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 修正提案 */}
      <section className="rounded-2xl border border-dashed border-border bg-surface/50 p-6 text-center">
        <p className="text-sm text-text-muted">
          この説明に誤りや改善点を見つけましたか?
        </p>
        <Link
          href={`/glossary/${term.slug}/suggest`}
          className="mt-3 inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
        >
          ✏️ この説明を改善提案する
        </Link>
      </section>
    </article>
  );
}
