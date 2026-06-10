"use client";

import { useMemo } from "react";
import Link from "next/link";
import SearchBar from "./SearchBar";
import { searchTerms, highlight } from "@/lib/search";
import DifficultyBadge from "@/components/glossary/DifficultyBadge";
import { getCategory } from "@/data/categories";

export default function SearchResults({ initialQuery }: { initialQuery: string }) {
  const results = useMemo(() => (initialQuery ? searchTerms(initialQuery, 50) : []), [initialQuery]);

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-text-primary">検索</h1>
      <div className="mb-6">
        <SearchBar initialQuery={initialQuery} autoFocus={!initialQuery} />
      </div>

      {initialQuery && (
        <p className="mb-5 text-sm text-text-muted">
          「<span className="font-medium text-text-primary">{initialQuery}</span>」の検索結果:{" "}
          {results.length}件
        </p>
      )}

      {initialQuery && results.length === 0 && (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <p className="text-text-muted">該当する用語が見つかりませんでした。</p>
          <p className="mt-2 text-sm text-text-muted">
            別のキーワードや、英語名・読み仮名でも検索してみてください。
          </p>
        </div>
      )}

      <div className="space-y-3">
        {results.map(({ term }) => {
          const cat = getCategory(term.category[0]);
          return (
            <Link
              key={term.slug}
              href={`/glossary/${term.slug}`}
              className="group block rounded-xl border border-border bg-surface p-5 transition-all hover:border-accent/50"
            >
              <div className="mb-1 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h2
                    className="font-bold text-text-primary group-hover:text-accent [&_mark]:bg-accent/30 [&_mark]:text-text-primary"
                    dangerouslySetInnerHTML={{ __html: highlight(term.name_ja, initialQuery) }}
                  />
                  <span
                    className="font-mono text-xs text-text-muted [&_mark]:bg-accent/30"
                    dangerouslySetInnerHTML={{ __html: highlight(term.name_en, initialQuery) }}
                  />
                </div>
                <DifficultyBadge difficulty={term.difficulty} />
              </div>
              <p
                className="text-sm leading-relaxed text-text-muted [&_mark]:bg-accent/30 [&_mark]:text-text-primary"
                dangerouslySetInnerHTML={{ __html: highlight(term.summary, initialQuery) }}
              />
              {cat && (
                <span className="mt-2 inline-flex items-center gap-1 rounded-md bg-bg px-2 py-1 text-xs text-text-muted">
                  {cat.icon} {cat.name}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
