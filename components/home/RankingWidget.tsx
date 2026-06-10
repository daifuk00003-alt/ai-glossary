import Link from "next/link";
import type { RankingEntry } from "@/types/glossary";

function TrendIcon({ entry }: { entry: RankingEntry }) {
  if (entry.trend === "new") return <span className="text-accent">🆕</span>;
  if (entry.trending) return <span title="急上昇">🔥</span>;
  if (entry.trend === "up") return <span className="text-beginner">▲{entry.trend_diff}</span>;
  if (entry.trend === "down") return <span className="text-advanced">▼{entry.trend_diff}</span>;
  return <span className="text-text-muted">—</span>;
}

export default function RankingWidget({ entries }: { entries: RankingEntry[] }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-bold text-text-primary">
          <span>🔥</span> 今週の人気用語
        </h2>
        <Link href="/ranking" className="text-xs font-medium text-accent hover:underline">
          すべて見る →
        </Link>
      </div>
      <ol className="space-y-1">
        {entries.map((e) => (
          <li key={e.slug}>
            <Link
              href={`/glossary/${e.slug}`}
              className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-surface-hover"
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                  e.rank <= 3 ? "bg-accent text-white" : "bg-bg text-text-muted"
                }`}
              >
                {e.rank}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-text-primary">{e.name_ja}</span>
              <span className="shrink-0 text-xs">
                <TrendIcon entry={e} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
