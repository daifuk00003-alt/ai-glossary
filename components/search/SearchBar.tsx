"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { searchTerms, type SearchResult } from "@/lib/search";
import { pushSearchHistory } from "@/lib/bookmarks";
import DifficultyBadge from "@/components/glossary/DifficultyBadge";

export default function SearchBar({
  size = "md",
  autoFocus = false,
  initialQuery = "",
}: {
  size?: "md" | "lg";
  autoFocus?: boolean;
  initialQuery?: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // debounce 300ms
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (query.trim()) {
        setResults(searchTerms(query, 6));
        setOpen(true);
      } else {
        setResults([]);
        setOpen(false);
      }
      setActiveIdx(-1);
    }, 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  // 外側クリックで閉じる
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const submit = (q: string) => {
    if (!q.trim()) return;
    pushSearchHistory(q.trim());
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open || results.length === 0) {
      if (e.key === "Enter") submit(query);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIdx >= 0) {
        router.push(`/glossary/${results[activeIdx].term.slug}`);
        setOpen(false);
      } else {
        submit(query);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-muted">
          <svg width={size === "lg" ? 22 : 18} height={size === "lg" ? 22 : 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          autoFocus={autoFocus}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          onFocus={() => query.trim() && setOpen(true)}
          placeholder="用語を検索(例: トークン, LLM, embedding)"
          className={`w-full rounded-xl border border-border bg-surface text-text-primary placeholder:text-text-muted/70 outline-none transition-colors focus:border-accent ${
            size === "lg" ? "py-4 pl-12 pr-4 text-lg" : "py-2.5 pl-11 pr-4 text-sm"
          }`}
        />
      </div>

      {open && results.length > 0 && (
        <div className="animate-fade-in-up absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-border bg-surface shadow-2xl">
          {results.map((r, i) => (
            <Link
              key={r.term.slug}
              href={`/glossary/${r.term.slug}`}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between gap-3 border-b border-border px-4 py-3 last:border-b-0 ${
                i === activeIdx ? "bg-surface-hover" : "hover:bg-surface-hover"
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate font-medium text-text-primary">{r.term.name_ja}</span>
                  <span className="truncate font-mono text-xs text-text-muted">{r.term.name_en}</span>
                </div>
                <p className="truncate text-xs text-text-muted">{r.term.summary}</p>
              </div>
              <DifficultyBadge difficulty={r.term.difficulty} />
            </Link>
          ))}
          <button
            onClick={() => submit(query)}
            className="block w-full bg-bg px-4 py-2.5 text-left text-sm text-accent hover:bg-surface-hover"
          >
            「{query}」をすべて検索 →
          </button>
        </div>
      )}
    </div>
  );
}
