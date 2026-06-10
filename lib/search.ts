import Fuse from "fuse.js";
import { terms } from "@/data/terms";
import type { GlossaryTerm } from "@/types/glossary";

// 表記ゆれ・全角半角を吸収するための正規化
function normalize(s: string): string {
  return s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ー－—–]/g, "")
    .replace(/\s+/g, "");
}

// 検索用に正規化フィールドを追加したインデックス
const indexed = terms.map((t) => ({
  ...t,
  _name_ja_n: normalize(t.name_ja),
  _name_en_n: normalize(t.name_en),
  _reading_n: normalize(t.reading),
}));

const fuse = new Fuse(indexed, {
  keys: [
    { name: "name_ja", weight: 3 },
    { name: "_name_ja_n", weight: 3 },
    { name: "name_en", weight: 2.5 },
    { name: "_name_en_n", weight: 2.5 },
    { name: "reading", weight: 2 },
    { name: "_reading_n", weight: 2 },
    { name: "tags", weight: 1.5 },
    { name: "summary", weight: 1 },
    { name: "description", weight: 0.5 },
  ],
  threshold: 0.4,
  ignoreLocation: true,
  includeScore: true,
  minMatchCharLength: 1,
});

export interface SearchResult {
  term: GlossaryTerm;
  score: number;
}

export function searchTerms(query: string, limit = 50): SearchResult[] {
  const q = query.trim();
  if (!q) return [];
  // 正規化クエリでも検索しヒット率を上げる
  const results = fuse.search(q);
  if (results.length === 0) {
    const nq = normalize(q);
    if (nq && nq !== q) {
      return fuse
        .search(nq)
        .slice(0, limit)
        .map((r) => ({ term: r.item as GlossaryTerm, score: r.score ?? 1 }));
    }
  }
  return results
    .slice(0, limit)
    .map((r) => ({ term: r.item as GlossaryTerm, score: r.score ?? 1 }));
}

/** ハイライト用: 検索語にマッチした部分を <mark> で囲む */
export function highlight(text: string, query: string): string {
  const q = query.trim();
  if (!q) return text;
  try {
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(${escaped})`, "gi");
    return text.replace(re, "<mark>$1</mark>");
  } catch {
    return text;
  }
}
