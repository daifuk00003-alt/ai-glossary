import { terms, getTerm } from "@/data/terms";
import type { GraphData, GraphEdge, GraphNode } from "@/types/glossary";

// related_terms から無向グラフのエッジを生成する。
// weight は双方向リンクなら強(5)、片方向なら中(3) とする簡易ルール。
export function buildGraphData(): GraphData {
  const nodes: GraphNode[] = terms.map((t) => ({
    id: t.slug,
    name_ja: t.name_ja,
    category: t.category[0],
    difficulty: t.difficulty,
  }));

  const edgeSet = new Map<string, GraphEdge>();

  for (const t of terms) {
    for (const rel of t.related_terms) {
      if (!getTerm(rel)) continue;
      const [a, b] = [t.slug, rel].sort();
      const key = `${a}__${b}`;
      // 相互リンクか判定
      const relTerm = getTerm(rel);
      const mutual = relTerm?.related_terms.includes(t.slug) ?? false;
      const weight = mutual ? 5 : 3;
      const existing = edgeSet.get(key);
      if (!existing || weight > existing.weight) {
        edgeSet.set(key, { source: a, target: b, weight });
      }
    }
  }

  return { nodes, edges: Array.from(edgeSet.values()) };
}

/** 特定ノード中心のサブグラフ(隣接1ホップ)を返す */
export function buildSubgraph(centerSlug: string): GraphData {
  const full = buildGraphData();
  const neighbors = new Set<string>([centerSlug]);
  for (const e of full.edges) {
    if (e.source === centerSlug) neighbors.add(e.target);
    if (e.target === centerSlug) neighbors.add(e.source);
  }
  return {
    nodes: full.nodes.filter((n) => neighbors.has(n.id)),
    edges: full.edges.filter((e) => neighbors.has(e.source) && neighbors.has(e.target)),
  };
}
