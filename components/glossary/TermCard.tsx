import Link from "next/link";
import type { GlossaryTerm } from "@/types/glossary";
import { getCategory } from "@/data/categories";
import DifficultyBadge from "./DifficultyBadge";

export default function TermCard({ term }: { term: GlossaryTerm }) {
  const cat = getCategory(term.category[0]);
  return (
    <Link
      href={`/glossary/${term.slug}`}
      className="group relative flex flex-col rounded-xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate font-bold text-text-primary transition-colors group-hover:text-accent">
            {term.name_ja}
          </h3>
          <p className="truncate font-mono text-xs text-text-muted">{term.name_en}</p>
        </div>
        <DifficultyBadge difficulty={term.difficulty} />
      </div>

      <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-text-muted">{term.summary}</p>

      <div className="mt-auto flex items-center gap-2">
        {cat && (
          <span className="inline-flex items-center gap-1 rounded-md bg-bg px-2 py-1 text-xs text-text-muted">
            <span>{cat.icon}</span>
            {cat.name}
          </span>
        )}
      </div>
    </Link>
  );
}
