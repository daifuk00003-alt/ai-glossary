"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import type { GlossaryTerm } from "@/types/glossary";

// 説明文中の専門用語(リンク化)にホバー/タップでポップアップ簡易説明を表示
export default function InlineTermPopup({ term }: { term: GlossaryTerm }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    timer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <span
      className="relative inline-block"
      onMouseEnter={show}
      onMouseLeave={hide}
    >
      <button
        onClick={(e) => {
          e.preventDefault();
          setOpen((v) => !v);
        }}
        className="cursor-pointer border-b border-dashed border-accent/60 font-medium text-accent transition-colors hover:border-accent hover:text-accent-glow"
      >
        {term.name_ja}
      </button>

      {open && (
        <span
          className="animate-fade-in-up absolute bottom-full left-1/2 z-30 mb-2 block w-72 -translate-x-1/2 rounded-xl border border-border bg-surface p-4 text-left shadow-2xl"
          onMouseEnter={show}
          onMouseLeave={hide}
        >
          <span className="mb-1 block font-mono text-xs text-text-muted">{term.name_en}</span>
          <span className="mb-2 block text-sm font-bold text-text-primary">{term.name_ja}</span>
          <span className="block text-xs leading-relaxed text-text-muted">{term.summary}</span>
          <Link
            href={`/glossary/${term.slug}`}
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
          >
            詳しく見る
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </Link>
          {/* 吹き出しの矢印 */}
          <span className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1 rotate-45 border-b border-r border-border bg-surface" />
        </span>
      )}
    </span>
  );
}
