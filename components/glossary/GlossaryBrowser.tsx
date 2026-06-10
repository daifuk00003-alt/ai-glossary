"use client";

import { useMemo, useState } from "react";
import type { CategoryId, Difficulty } from "@/types/glossary";
import { categories } from "@/data/categories";
import {
  filterTerms,
  sortTerms,
  kanaRowOf,
  alphabetOf,
  KANA_ROW_LABELS,
  type SortKey,
} from "@/lib/glossary";
import TermCard from "./TermCard";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: "beginner", label: "初級" },
  { value: "intermediate", label: "中級" },
  { value: "advanced", label: "上級" },
];

type IndexMode = "kana" | "alphabet";

export default function GlossaryBrowser() {
  const [indexMode, setIndexMode] = useState<IndexMode>("kana");
  const [activeIndex, setActiveIndex] = useState<string | null>(null);
  const [selectedCats, setSelectedCats] = useState<CategoryId[]>([]);
  const [selectedDiffs, setSelectedDiffs] = useState<Difficulty[]>([]);
  const [sort, setSort] = useState<SortKey>("kana");

  const toggleCat = (id: CategoryId) =>
    setSelectedCats((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));
  const toggleDiff = (d: Difficulty) =>
    setSelectedDiffs((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));

  const filtered = useMemo(() => {
    let list = filterTerms({ categories: selectedCats, difficulties: selectedDiffs });
    if (activeIndex) {
      list = list.filter((t) =>
        indexMode === "kana" ? kanaRowOf(t.reading) === activeIndex : alphabetOf(t) === activeIndex,
      );
    }
    return sortTerms(list, sort);
  }, [selectedCats, selectedDiffs, activeIndex, indexMode, sort]);

  const hasFilters = selectedCats.length > 0 || selectedDiffs.length > 0 || activeIndex;

  return (
    <div>
      {/* 索引タブ */}
      <div className="mb-4 flex items-center gap-2">
        <div className="inline-flex rounded-lg border border-border bg-surface p-1">
          {(["kana", "alphabet"] as IndexMode[]).map((m) => (
            <button
              key={m}
              onClick={() => {
                setIndexMode(m);
                setActiveIndex(null);
                setSort(m === "kana" ? "kana" : "alphabet");
              }}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                indexMode === m ? "bg-accent text-white" : "text-text-muted hover:text-text-primary"
              }`}
            >
              {m === "kana" ? "あいうえお順" : "A-Z順"}
            </button>
          ))}
        </div>
      </div>

      {/* 索引ボタン群 */}
      <div className="mb-5 flex flex-wrap gap-1.5">
        <button
          onClick={() => setActiveIndex(null)}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            !activeIndex ? "bg-accent/10 text-accent" : "border border-border text-text-muted hover:text-text-primary"
          }`}
        >
          すべて
        </button>
        {(indexMode === "kana" ? KANA_ROW_LABELS : ALPHABET).map((idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
            className={`min-w-9 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              activeIndex === idx ? "bg-accent text-white" : "border border-border text-text-muted hover:border-accent hover:text-accent"
            }`}
          >
            {idx}
          </button>
        ))}
      </div>

      {/* フィルター */}
      <div className="mb-6 space-y-3 rounded-xl border border-border bg-surface p-4">
        <div>
          <span className="mb-2 block text-xs font-bold text-text-muted">カテゴリ</span>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => toggleCat(c.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  selectedCats.includes(c.id)
                    ? "bg-accent text-white"
                    : "border border-border text-text-muted hover:text-text-primary"
                }`}
              >
                {c.icon} {c.name}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <span className="mb-2 block text-xs font-bold text-text-muted">難易度</span>
            <div className="flex gap-1.5">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d.value}
                  onClick={() => toggleDiff(d.value)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    selectedDiffs.includes(d.value)
                      ? "bg-accent text-white"
                      : "border border-border text-text-muted hover:text-text-primary"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="mb-2 block text-xs font-bold text-text-muted">並び替え</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-lg border border-border bg-bg px-3 py-1.5 text-xs text-text-primary outline-none"
            >
              <option value="kana">あいうえお順</option>
              <option value="alphabet">アルファベット順</option>
              <option value="updated">更新日順</option>
              <option value="popular">人気順</option>
            </select>
          </div>
          {hasFilters && (
            <button
              onClick={() => {
                setSelectedCats([]);
                setSelectedDiffs([]);
                setActiveIndex(null);
              }}
              className="ml-auto self-end text-xs text-accent hover:underline"
            >
              フィルターをクリア
            </button>
          )}
        </div>
      </div>

      <p className="mb-4 text-sm text-text-muted">{filtered.length}件の用語</p>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-12 text-center text-text-muted">
          条件に一致する用語が見つかりませんでした。
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((term) => (
            <TermCard key={term.slug} term={term} />
          ))}
        </div>
      )}
    </div>
  );
}
