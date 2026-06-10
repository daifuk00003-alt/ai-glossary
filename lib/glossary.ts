import { terms, termMap, getTerm } from "@/data/terms";
import { categories, getCategory } from "@/data/categories";
import type { CategoryId, Difficulty, GlossaryTerm } from "@/types/glossary";

export { terms, termMap, getTerm, categories, getCategory };

/** 50音の行 → 先頭かなのマッピング */
const KANA_ROWS: Record<string, string[]> = {
  あ: ["あ", "い", "う", "え", "お"],
  か: ["か", "き", "く", "け", "こ", "が", "ぎ", "ぐ", "げ", "ご"],
  さ: ["さ", "し", "す", "せ", "そ", "ざ", "じ", "ず", "ぜ", "ぞ"],
  た: ["た", "ち", "つ", "て", "と", "だ", "ぢ", "づ", "で", "ど"],
  な: ["な", "に", "ぬ", "ね", "の"],
  は: ["は", "ひ", "ふ", "へ", "ほ", "ば", "び", "ぶ", "べ", "ぼ", "ぱ", "ぴ", "ぷ", "ぺ", "ぽ"],
  ま: ["ま", "み", "む", "め", "も"],
  や: ["や", "ゆ", "よ"],
  ら: ["ら", "り", "る", "れ", "ろ"],
  わ: ["わ", "を", "ん"],
};

export const KANA_ROW_LABELS = Object.keys(KANA_ROWS);

/** 読みの先頭文字から、属する行(あ/か/...)を返す */
export function kanaRowOf(reading: string): string | null {
  const head = reading.charAt(0);
  for (const [row, kanas] of Object.entries(KANA_ROWS)) {
    if (kanas.includes(head)) return row;
  }
  return null;
}

/** 英語名の先頭アルファベット(大文字)を返す */
export function alphabetOf(term: GlossaryTerm): string {
  const c = term.name_en.charAt(0).toUpperCase();
  return /[A-Z]/.test(c) ? c : "#";
}

export interface TermFilter {
  categories?: CategoryId[];
  difficulties?: Difficulty[];
  query?: string;
}

export type SortKey = "kana" | "alphabet" | "updated" | "popular";

export function filterTerms(filter: TermFilter): GlossaryTerm[] {
  return terms.filter((t) => {
    if (filter.categories && filter.categories.length > 0) {
      if (!t.category.some((c) => filter.categories!.includes(c))) return false;
    }
    if (filter.difficulties && filter.difficulties.length > 0) {
      if (!filter.difficulties.includes(t.difficulty)) return false;
    }
    return true;
  });
}

export function sortTerms(list: GlossaryTerm[], key: SortKey): GlossaryTerm[] {
  const arr = [...list];
  switch (key) {
    case "kana":
      return arr.sort((a, b) => a.reading.localeCompare(b.reading, "ja"));
    case "alphabet":
      return arr.sort((a, b) => a.name_en.localeCompare(b.name_en, "en"));
    case "updated":
      return arr.sort((a, b) => b.updated_at.localeCompare(a.updated_at));
    case "popular":
      return arr.sort((a, b) => (b.view_count ?? 0) - (a.view_count ?? 0));
    default:
      return arr;
  }
}

export function getRelatedTerms(slug: string): GlossaryTerm[] {
  const term = getTerm(slug);
  if (!term) return [];
  return term.related_terms
    .map((s) => getTerm(s))
    .filter((t): t is GlossaryTerm => Boolean(t))
    .slice(0, 10);
}

export function getTermsByCategory(categoryId: CategoryId): GlossaryTerm[] {
  return terms.filter((t) => t.category.includes(categoryId));
}

export function getRecentTerms(count = 5): GlossaryTerm[] {
  return sortTerms(terms, "updated").slice(0, count);
}

export function getDifficultyLabel(d: Difficulty): string {
  return { beginner: "初級", intermediate: "中級", advanced: "上級" }[d];
}
