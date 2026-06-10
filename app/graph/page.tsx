import type { Metadata } from "next";
import { Suspense } from "react";
import GraphPageClient from "@/components/graph/GraphPageClient";
import { buildGraphData } from "@/lib/graph";
import { terms } from "@/data/terms";

export const metadata: Metadata = {
  title: "用語関係グラフ",
  description: "AI用語同士のつながりをネットワーク図で可視化。関連概念をたどって体系的に学べます。",
};

export default function GraphPage() {
  const data = buildGraphData();
  const viewCounts: Record<string, number> = {};
  for (const t of terms) viewCounts[t.slug] = t.view_count ?? 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-text-primary sm:text-3xl">
          🕸️ 用語関係グラフ
        </h1>
        <p className="mt-2 text-sm text-text-muted">
          用語同士のつながりをネットワークで可視化しています。ノードをたどって関連概念を探索できます。
        </p>
      </header>
      <Suspense fallback={<div className="rounded-2xl border border-border bg-surface p-20 text-center text-text-muted">グラフを読み込み中...</div>}>
        <GraphPageClient data={data} viewCounts={viewCounts} />
      </Suspense>
    </div>
  );
}
