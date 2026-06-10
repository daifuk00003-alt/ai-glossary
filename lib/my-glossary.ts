"use client";

import type {
  GlossaryTerm,
  LearningStatus,
  MyGlossaryItem,
  MyGlossaryStore,
} from "@/types/glossary";

const KEY = "my_glossary";

function read(): MyGlossaryStore {
  if (typeof window === "undefined") return { items: [], updated_at: "" };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { items: [], updated_at: "" };
    return JSON.parse(raw) as MyGlossaryStore;
  } catch {
    return { items: [], updated_at: "" };
  }
}

function write(store: MyGlossaryStore) {
  if (typeof window === "undefined") return;
  store.updated_at = new Date().toISOString();
  localStorage.setItem(KEY, JSON.stringify(store));
  // 同一タブ内のリスナーへ通知
  window.dispatchEvent(new CustomEvent("my-glossary-change"));
}

export function getMyGlossary(): MyGlossaryItem[] {
  return read().items;
}

export function isInMyGlossary(slug: string): boolean {
  return read().items.some((i) => i.slug === slug);
}

export function addToMyGlossary(term: GlossaryTerm) {
  const store = read();
  if (store.items.some((i) => i.slug === term.slug)) return;
  store.items.push({
    slug: term.slug,
    name_ja: term.name_ja,
    name_en: term.name_en,
    category: term.category[0],
    difficulty: term.difficulty,
    status: "unlearned",
    added_at: new Date().toISOString(),
  });
  write(store);
}

export function removeFromMyGlossary(slug: string) {
  const store = read();
  store.items = store.items.filter((i) => i.slug !== slug);
  write(store);
}

export function removeManyFromMyGlossary(slugs: string[]) {
  const set = new Set(slugs);
  const store = read();
  store.items = store.items.filter((i) => !set.has(i.slug));
  write(store);
}

export function toggleMyGlossary(term: GlossaryTerm): boolean {
  if (isInMyGlossary(term.slug)) {
    removeFromMyGlossary(term.slug);
    return false;
  }
  addToMyGlossary(term);
  return true;
}

export function setStatus(slug: string, status: LearningStatus) {
  const store = read();
  const item = store.items.find((i) => i.slug === slug);
  if (item) {
    item.status = status;
    item.last_studied_at = new Date().toISOString();
    write(store);
  }
}

export function getStats() {
  const items = read().items;
  const total = items.length;
  const learned = items.filter((i) => i.status === "learned").length;
  const learning = items.filter((i) => i.status === "learning").length;
  const rate = total === 0 ? 0 : Math.round((learned / total) * 100);
  return { total, learned, learning, rate };
}
