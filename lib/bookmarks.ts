"use client";

// ブックマーク(マイ単語帳とは別の、軽量な「お気に入り」)
const KEY = "bookmarks";

function read(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}
function write(slugs: string[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(slugs));
  window.dispatchEvent(new CustomEvent("bookmarks-change"));
}

export function getBookmarks(): string[] {
  return read();
}
export function isBookmarked(slug: string): boolean {
  return read().includes(slug);
}
export function toggleBookmark(slug: string): boolean {
  const list = read();
  if (list.includes(slug)) {
    write(list.filter((s) => s !== slug));
    return false;
  }
  write([...list, slug]);
  return true;
}

// 検索履歴(直近5件)
const HISTORY_KEY = "search_history";
export function getSearchHistory(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}
export function pushSearchHistory(query: string) {
  if (typeof window === "undefined" || !query.trim()) return;
  const list = getSearchHistory().filter((q) => q !== query);
  list.unshift(query);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 5)));
}
