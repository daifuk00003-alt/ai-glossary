"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { CategoryId, Difficulty, LearningStatus, MyGlossaryItem } from "@/types/glossary";
import {
  getMyGlossary,
  removeManyFromMyGlossary,
  setStatus,
  getStats,
} from "@/lib/my-glossary";
import { getCategory, categories } from "@/data/categories";
import DifficultyBadge from "@/components/glossary/DifficultyBadge";

const STATUS_LABEL: Record<LearningStatus, string> = {
  unlearned: "未学習",
  learning: "学習中",
  learned: "学習済み",
};
const STATUS_COLOR: Record<LearningStatus, string> = {
  unlearned: "text-text-muted",
  learning: "text-intermediate",
  learned: "text-beginner",
};

type SortKey = "added" | "kana" | "difficulty" | "status";

export default function MyGlossaryView() {
  const router = useRouter();
  const [items, setItems] = useState<MyGlossaryItem[]>([]);
  const [stats, setStats] = useState({ total: 0, learned: 0, learning: 0, rate: 0 });
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [filterCat, setFilterCat] = useState<CategoryId | "">("");
  const [filterDiff, setFilterDiff] = useState<Difficulty | "">("");
  const [filterStatus, setFilterStatus] = useState<LearningStatus | "">("");
  const [sort, setSort] = useState<SortKey>("added");

  const refresh = () => {
    setItems(getMyGlossary());
    setStats(getStats());
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();
    const handler = () => refresh();
    window.addEventListener("my-glossary-change", handler);
    return () => window.removeEventListener("my-glossary-change", handler);
  }, []);

  const filtered = useMemo(() => {
    let list = [...items];
    if (filterCat) list = list.filter((i) => i.category === filterCat);
    if (filterDiff) list = list.filter((i) => i.difficulty === filterDiff);
    if (filterStatus) list = list.filter((i) => i.status === filterStatus);
    const diffOrder: Record<Difficulty, number> = { beginner: 0, intermediate: 1, advanced: 2 };
    const statusOrder: Record<LearningStatus, number> = { unlearned: 0, learning: 1, learned: 2 };
    switch (sort) {
      case "kana":
        list.sort((a, b) => a.name_ja.localeCompare(b.name_ja, "ja"));
        break;
      case "difficulty":
        list.sort((a, b) => diffOrder[a.difficulty] - diffOrder[b.difficulty]);
        break;
      case "status":
        list.sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
        break;
      default:
        list.sort((a, b) => b.added_at.localeCompare(a.added_at));
    }
    return list;
  }, [items, filterCat, filterDiff, filterStatus, sort]);

  const toggleSelect = (slug: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  const allSelected = filtered.length > 0 && filtered.every((i) => selected.has(i.slug));
  const toggleAll = () => {
    if (allSelected) setSelected(new Set());
    else setSelected(new Set(filtered.map((i) => i.slug)));
  };

  const removeSelected = () => {
    removeManyFromMyGlossary([...selected]);
    setSelected(new Set());
    refresh();
  };

  const studySelected = () => {
    const slugs = selected.size > 0 ? [...selected] : filtered.map((i) => i.slug);
    if (slugs.length === 0) return;
    router.push(`/my-glossary/flashcard?slugs=${slugs.join(",")}`);
  };

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface p-12 text-center">
        <p className="text-4xl">📚</p>
        <p className="mt-4 font-bold text-text-primary">マイ単語帳はまだ空です</p>
        <p className="mt-2 text-sm text-text-muted">
          用語の詳細ページの「マイ単語帳に追加」ボタンから、気になる用語を保存しましょう。
        </p>
        <Link
          href="/glossary"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white"
        >
          用語を探す →
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* 統計 */}
      <div className="mb-6 rounded-2xl border border-border bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-6 text-sm">
            <div>
              <span className="text-text-muted">登録</span>{" "}
              <span className="font-bold text-text-primary">{stats.total}語</span>
            </div>
            <div>
              <span className="text-text-muted">学習済み</span>{" "}
              <span className="font-bold text-beginner">{stats.learned}語</span>
            </div>
            <div>
              <span className="text-text-muted">達成率</span>{" "}
              <span className="font-bold text-accent">{stats.rate}%</span>
            </div>
          </div>
          <button
            onClick={studySelected}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-105"
          >
            🎴 フラッシュカードで学ぶ
          </button>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-bg">
          <div
            className="h-full rounded-full bg-accent transition-all"
            style={{ width: `${stats.rate}%` }}
          />
        </div>
      </div>

      {/* フィルター */}
      <div className="mb-4 flex flex-wrap gap-2">
        <select value={filterCat} onChange={(e) => setFilterCat(e.target.value as CategoryId | "")} className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-text-primary outline-none">
          <option value="">全カテゴリ</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={filterDiff} onChange={(e) => setFilterDiff(e.target.value as Difficulty | "")} className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-text-primary outline-none">
          <option value="">全難易度</option>
          <option value="beginner">初級</option>
          <option value="intermediate">中級</option>
          <option value="advanced">上級</option>
        </select>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value as LearningStatus | "")} className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-text-primary outline-none">
          <option value="">全ステータス</option>
          <option value="unlearned">未学習</option>
          <option value="learning">学習中</option>
          <option value="learned">学習済み</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="ml-auto rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-text-primary outline-none">
          <option value="added">追加日順</option>
          <option value="kana">あいうえお順</option>
          <option value="difficulty">難易度順</option>
          <option value="status">学習状況順</option>
        </select>
      </div>

      {/* 一括操作 */}
      <div className="mb-3 flex items-center gap-3 text-sm">
        <label className="flex items-center gap-2 text-text-muted">
          <input type="checkbox" checked={allSelected} onChange={toggleAll} className="accent-[var(--accent)]" />
          全選択
        </label>
        {selected.size > 0 && (
          <>
            <span className="text-text-muted">{selected.size}件選択中</span>
            <button onClick={removeSelected} className="text-advanced hover:underline">選択を削除</button>
            <button onClick={studySelected} className="text-accent hover:underline">選択で学習</button>
          </>
        )}
      </div>

      {/* リスト */}
      <div className="space-y-2">
        {filtered.map((item) => {
          const cat = getCategory(item.category);
          return (
            <div
              key={item.slug}
              className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3"
            >
              <input
                type="checkbox"
                checked={selected.has(item.slug)}
                onChange={() => toggleSelect(item.slug)}
                className="accent-[var(--accent)]"
              />
              <Link href={`/glossary/${item.slug}`} className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate font-medium text-text-primary">{item.name_ja}</span>
                  <span className="hidden truncate font-mono text-xs text-text-muted sm:inline">{item.name_en}</span>
                </div>
                {cat && <span className="text-xs text-text-muted">{cat.icon} {cat.name}</span>}
              </Link>
              <DifficultyBadge difficulty={item.difficulty} />
              <select
                value={item.status}
                onChange={(e) => {
                  setStatus(item.slug, e.target.value as LearningStatus);
                  refresh();
                }}
                className={`rounded-lg border border-border bg-bg px-2 py-1 text-xs outline-none ${STATUS_COLOR[item.status]}`}
              >
                {(["unlearned", "learning", "learned"] as LearningStatus[]).map((s) => (
                  <option key={s} value={s}>{STATUS_LABEL[s]}</option>
                ))}
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
}
