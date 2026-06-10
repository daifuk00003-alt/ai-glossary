"use client";

import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import type { GraphData } from "@/types/glossary";
import { categories, getCategory } from "@/data/categories";

const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), { ssr: false });

interface GNode {
  id: string;
  name_ja: string;
  category: string;
  difficulty: string;
  val: number;
  color: string;
}
interface GLink {
  source: string;
  target: string;
  weight: number;
}

export default function TermGraph({
  data,
  viewCounts,
  focusSlug,
}: {
  data: GraphData;
  viewCounts: Record<string, number>;
  focusSlug?: string;
}) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fgRef = useRef<any>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [hoverNode, setHoverNode] = useState<GNode | null>(null);

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: Math.max(480, Math.min(window.innerHeight - 280, 700)),
        });
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxView = useMemo(
    () => Math.max(...Object.values(viewCounts), 1),
    [viewCounts],
  );

  const graphData = useMemo(() => {
    const nodes: GNode[] = data.nodes
      .filter((n) => selectedCats.length === 0 || selectedCats.includes(n.category))
      .map((n) => {
        const cat = getCategory(n.category);
        const views = viewCounts[n.id] ?? 0;
        return {
          id: n.id,
          name_ja: n.name_ja,
          category: n.category,
          difficulty: n.difficulty,
          val: 2 + (views / maxView) * 8,
          color: cat?.color ?? "#3b82f6",
        };
      });
    const nodeIds = new Set(nodes.map((n) => n.id));
    const links: GLink[] = data.edges
      .filter((e) => nodeIds.has(e.source) && nodeIds.has(e.target))
      .map((e) => ({ source: e.source, target: e.target, weight: e.weight }));
    return { nodes, links };
  }, [data, selectedCats, viewCounts, maxView]);

  const toggleCat = (id: string) =>
    setSelectedCats((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));

  // 検索でノードにフォーカス
  const focusNode = useCallback(
    (slug: string) => {
      const node = graphData.nodes.find((n) => n.id === slug);
      if (node && fgRef.current) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const n = node as any;
        fgRef.current.centerAt(n.x, n.y, 800);
        fgRef.current.zoom(4, 800);
      }
    },
    [graphData],
  );

  // 初期フォーカス
  useEffect(() => {
    if (focusSlug) {
      const t = setTimeout(() => focusNode(focusSlug), 800);
      return () => clearTimeout(t);
    }
  }, [focusSlug, focusNode]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const match = graphData.nodes.find(
      (n) => n.name_ja.includes(search) || n.id.includes(search.toLowerCase()),
    );
    if (match) focusNode(match.id);
  };

  return (
    <div className="rounded-2xl border border-border bg-surface">
      {/* ツールバー */}
      <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
        <form onSubmit={handleSearch} className="relative flex-1 min-w-[200px]">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="用語名で検索してフォーカス"
            className="w-full rounded-lg border border-border bg-bg py-2 pl-9 pr-3 text-sm text-text-primary outline-none focus:border-accent"
          />
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          </span>
        </form>
        <div className="flex gap-1.5">
          <button onClick={() => fgRef.current?.zoom(fgRef.current.zoom() * 1.4, 400)} className="rounded-lg border border-border px-3 py-2 text-sm text-text-muted hover:text-text-primary">＋</button>
          <button onClick={() => fgRef.current?.zoom(fgRef.current.zoom() / 1.4, 400)} className="rounded-lg border border-border px-3 py-2 text-sm text-text-muted hover:text-text-primary">－</button>
          <button onClick={() => fgRef.current?.zoomToFit(600, 40)} className="rounded-lg border border-border px-3 py-2 text-sm text-text-muted hover:text-text-primary">全体表示</button>
        </div>
      </div>

      {/* カテゴリフィルター */}
      <div className="flex flex-wrap gap-1.5 border-b border-border p-4">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => toggleCat(c.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
              selectedCats.includes(c.id) || selectedCats.length === 0
                ? "text-text-primary"
                : "text-text-muted opacity-50"
            }`}
            style={{
              backgroundColor: selectedCats.includes(c.id)
                ? `color-mix(in srgb, ${c.color} 25%, transparent)`
                : "transparent",
              border: `1px solid ${selectedCats.includes(c.id) ? c.color : "var(--border)"}`,
            }}
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.color }} />
            {c.name}
          </button>
        ))}
      </div>

      {/* グラフ本体 */}
      <div ref={containerRef} className="relative">
        {hoverNode && (
          <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-lg border border-border bg-bg/95 p-3 shadow-lg">
            <p className="text-sm font-bold text-text-primary">{hoverNode.name_ja}</p>
            <p className="text-xs text-text-muted">{getCategory(hoverNode.category as never)?.name}</p>
          </div>
        )}
        <ForceGraph2D
          ref={fgRef}
          graphData={graphData}
          width={dimensions.width}
          height={dimensions.height}
          backgroundColor="transparent"
          nodeRelSize={4}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          nodeLabel={(n: any) => n.name_ja}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          linkWidth={(l: any) => l.weight * 0.5}
          linkColor={() => "rgba(120,130,150,0.25)"}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onNodeHover={(n: any) => setHoverNode(n)}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onNodeClick={(n: any) => router.push(`/glossary/${n.id}`)}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          nodeCanvasObject={(node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
            const label = node.name_ja as string;
            const r = node.val as number;
            ctx.beginPath();
            ctx.arc(node.x, node.y, r, 0, 2 * Math.PI);
            ctx.fillStyle = node.color;
            ctx.fill();
            if (globalScale > 1.5) {
              const fontSize = Math.max(10 / globalScale, 2.5);
              ctx.font = `${fontSize}px sans-serif`;
              ctx.fillStyle = "rgba(232,237,245,0.85)";
              ctx.textAlign = "center";
              ctx.textBaseline = "top";
              ctx.fillText(label, node.x, node.y + r + 1);
            }
          }}
        />
      </div>

      <p className="border-t border-border p-3 text-center text-xs text-text-muted">
        ノードをクリックで詳細ページへ · ドラッグで移動 · ホイールでズーム · ノードサイズは人気度を表します
      </p>
    </div>
  );
}
