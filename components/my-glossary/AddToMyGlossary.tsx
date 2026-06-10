"use client";

import { useEffect, useState } from "react";
import type { GlossaryTerm } from "@/types/glossary";
import { isInMyGlossary, toggleMyGlossary } from "@/lib/my-glossary";

export default function AddToMyGlossary({
  term,
  size = "md",
}: {
  term: GlossaryTerm;
  size?: "sm" | "md";
}) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAdded(isInMyGlossary(term.slug));
  }, [term.slug]);

  const handle = () => {
    const now = toggleMyGlossary(term);
    setAdded(now);
  };

  return (
    <button
      onClick={handle}
      aria-pressed={added}
      className={`inline-flex items-center gap-2 rounded-lg border font-medium transition-colors ${
        size === "sm" ? "px-3 py-1.5 text-sm" : "px-4 py-2.5 text-sm"
      } ${
        added
          ? "border-accent bg-accent/10 text-accent"
          : "border-border text-text-muted hover:bg-surface-hover hover:text-text-primary"
      }`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill={added ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
      {added ? "単語帳に追加済み" : "マイ単語帳に追加"}
    </button>
  );
}
