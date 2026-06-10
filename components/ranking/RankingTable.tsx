"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import type { RankingEntry, RankingPeriod } from "@/types/glossary";
import { getCategory } from "@/data/categories";
import DifficultyBadge from "@/components/glossary/DifficultyBadge";

const PERIODS: { value: RankingPeriod; label: string }[] = [
  { value: "weekly", label: "週間" },
  { value: "monthly", label: "月間" },
  { value: "daily", label: "日間" },
];

function TrendCell({ entry }: { entry: RankingEntry }) {
  if (entry.trend === "new")
    return <span className="inline-flex items-center gap-1 text-accent">🆕 新登場</span>;
  if (entry.trend === "up")
    return <span className="inline-flex items-center gap-1 text-beginner">▲ {entry.trend_diff}{entry.trending && " 🔥急上昇"}</span>;
  if (entry.trend === "down")
    return <span className="inline-flex items-center gap-1 text-advanced">▼ {entry.trend_diff}</span>;
  return <span className="text-text-muted">— 変動なし</span>;
}

export default function RankingTable({
  initial,
}: {
  initial: Record<RankingPeriod, RankingEntry[]>;
}) {
  const [period, setPeriod] = useState<RankingPeriod>("weekly");
  const [trendingOnly, setTrendingOnly] = useState(false);

  const entries = useMemo(() => {
    const list = initial[period];
    return trendingOnly ? list.filter((e) => e.trending) : list;
  }, [initial, period, trendingOnly]);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-border bg-surface p-1">
          {PERIODS.map((p) => (
            <button
              key={p.value}
              onClick={() => setPeriod(p.value)}
              className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
                period === p.value ? "bg-accent text-white" : "text-text-muted hover:text-text-primary"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-text-muted">
          <input
            type="checkbox"
            checked={trendingOnly}
            onChange={(e) => setTrendingOnly(e.target.checked)}
            className="accent-[var(--accent)]"
          />
          🔥 急上昇のみ
        </label>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
        {/* ヘッダー */}
        <div className="hidden grid-cols-[3rem_1fr_6rem_8rem] gap-3 border-b border-border bg-bg px-4 py-3 text-xs font-bold text-text-muted sm:grid">
          <span>#</span>
          <span>用語名</span>
          <span className="text-right">閲覧数</span>
          <span>変動</span>
        </div>
        {entries.length === 0 ? (
          <p className="p-10 text-center text-text-muted">該当する用語がありません。</p>
        ) : (
          entries.map((e) => {
            const cat = getCategory(e.category);
            return (
              <Link
                key={e.slug}
                href={`/glossary/${e.slug}`}
                className="grid grid-cols-[2.5rem_1fr] items-center gap-3 border-b border-border px-4 py-3 transition-colors last:border-b-0 hover:bg-surface-hover sm:grid-cols-[3rem_1fr_6rem_8rem]"
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-md text-sm font-bold ${
                    e.rank <= 3 ? "bg-accent text-white" : "bg-bg text-text-muted"
                  }`}
                >
                  {e.rank}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium text-text-primary">{e.name_ja}</span>
                    <DifficultyBadge difficulty={e.difficulty} />
                  </div>
                  <div className="flex items-center gap-2 text-xs text-text-muted">
                    {cat && <span>{cat.icon} {cat.name}</span>}
                    <span className="sm:hidden">· {e.view_count.toLocaleString()} 回</span>
                    <span className="sm:hidden"><TrendCell entry={e} /></span>
                  </div>
                </div>
                <span className="hidden text-right font-mono text-sm text-text-primary sm:block">
                  {e.view_count.toLocaleString()}
                </span>
                <span className="hidden text-xs sm:block">
                  <TrendCell entry={e} />
                </span>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
