import Link from "next/link";
import SearchBar from "@/components/search/SearchBar";
import TermCard from "@/components/glossary/TermCard";
import RankingWidget from "@/components/home/RankingWidget";
import { categories } from "@/data/categories";
import { terms, getRecentTerms, getTermsByCategory } from "@/lib/glossary";
import { getRanking } from "@/lib/ranking";

export default function HomePage() {
  const recentTerms = getRecentTerms(5);
  const ranking = getRanking("weekly", 5);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      {/* ヒーロー */}
      <section className="relative overflow-hidden py-16 sm:py-24 text-center">
        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[600px] max-w-full -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs text-text-muted">
            <span className="h-2 w-2 rounded-full bg-beginner" />
            {terms.length}語以上を収録 · 随時追加中
          </div>
          <h1 className="mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl">
            わからない言葉を、
            <br className="sm:hidden" />
            <span className="text-accent text-glow">ここで終わらせる。</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-text-muted">
            Claude・AIの専門用語を、初心者から上級者までわかりやすく。
            入れ子式の解説で、その場で疑問を解消できます。
          </p>
          <div className="mx-auto mt-8 max-w-xl">
            <SearchBar size="lg" />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-text-muted">
            <span>人気:</span>
            {["LLM", "トークン", "プロンプト", "RAG", "Claude"].map((kw) => (
              <Link
                key={kw}
                href={`/search?q=${encodeURIComponent(kw)}`}
                className="rounded-full border border-border bg-surface px-3 py-1 transition-colors hover:border-accent hover:text-accent"
              >
                {kw}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* カテゴリ */}
      <section className="py-8">
        <h2 className="mb-5 text-xl font-bold text-text-primary">カテゴリから探す</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat) => {
            const count = getTermsByCategory(cat.id).length;
            return (
              <Link
                key={cat.id}
                href={`/category/${cat.id}`}
                className="group flex items-center gap-3 rounded-xl border border-border bg-surface p-4 transition-all hover:-translate-y-0.5 hover:border-accent/50"
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-xl"
                  style={{ backgroundColor: `color-mix(in srgb, ${cat.color} 15%, transparent)` }}
                >
                  {cat.icon}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-text-primary group-hover:text-accent">{cat.name}</p>
                  <p className="text-xs text-text-muted">{count}語</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 2カラム: 最近追加 + ランキング */}
      <section className="grid gap-8 py-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-text-primary">最近追加された用語</h2>
            <Link href="/glossary" className="text-sm font-medium text-accent hover:underline">
              用語一覧 →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {recentTerms.map((term) => (
              <TermCard key={term.slug} term={term} />
            ))}
          </div>
        </div>
        <div className="lg:col-span-1">
          <RankingWidget entries={ranking} />
          <Link
            href="/my-glossary"
            className="mt-4 flex items-center justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/50"
          >
            <div>
              <p className="flex items-center gap-2 font-bold text-text-primary">📚 マイ単語帳</p>
              <p className="mt-1 text-xs text-text-muted">気になる用語を保存して復習</p>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </Link>
        </div>
      </section>

      {/* CTA: グラフ */}
      <section className="py-8">
        <Link
          href="/graph"
          className="group relative flex flex-col items-start gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative">
            <h2 className="flex items-center gap-2 text-xl font-bold text-text-primary">🕸️ 用語関係グラフ</h2>
            <p className="mt-2 max-w-md text-sm text-text-muted">
              用語同士のつながりをネットワーク図で可視化。関連する概念をたどって、体系的に理解を深められます。
            </p>
          </div>
          <span className="relative inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-transform group-hover:scale-105">
            グラフを見る
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </span>
        </Link>
      </section>
    </div>
  );
}
