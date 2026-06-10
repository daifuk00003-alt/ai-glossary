import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { categories, getCategory } from "@/data/categories";
import { getTermsByCategory, sortTerms } from "@/lib/glossary";
import TermCard from "@/components/glossary/TermCard";
import type { CategoryId } from "@/types/glossary";

export function generateStaticParams() {
  return categories.map((c) => ({ name: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>;
}): Promise<Metadata> {
  const { name } = await params;
  const cat = getCategory(name as CategoryId);
  if (!cat) return { title: "カテゴリが見つかりません" };
  return {
    title: `${cat.name}の用語一覧`,
    description: `${cat.name}カテゴリのAI用語一覧。${cat.description}`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const cat = getCategory(name as CategoryId);
  if (!cat) notFound();

  const terms = sortTerms(getTermsByCategory(cat.id), "kana");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav className="mb-6 flex items-center gap-2 text-xs text-text-muted">
        <Link href="/" className="hover:text-accent">ホーム</Link>
        <span>/</span>
        <Link href="/glossary" className="hover:text-accent">用語一覧</Link>
        <span>/</span>
        <span className="text-text-primary">{cat.name}</span>
      </nav>

      <header className="mb-8 flex items-center gap-4">
        <span
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl"
          style={{ backgroundColor: `color-mix(in srgb, ${cat.color} 18%, transparent)` }}
        >
          {cat.icon}
        </span>
        <div>
          <h1 className="text-2xl font-bold text-text-primary sm:text-3xl">{cat.name}</h1>
          <p className="mt-1 text-sm text-text-muted">{cat.description} · {terms.length}語</p>
        </div>
      </header>

      {terms.length === 0 ? (
        <p className="rounded-xl border border-border bg-surface p-10 text-center text-text-muted">
          このカテゴリの用語はまだ登録されていません。
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {terms.map((term) => (
            <TermCard key={term.slug} term={term} />
          ))}
        </div>
      )}

      {/* 他のカテゴリ */}
      <section className="mt-12">
        <h2 className="mb-4 text-sm font-bold text-text-muted">他のカテゴリ</h2>
        <div className="flex flex-wrap gap-2">
          {categories
            .filter((c) => c.id !== cat.id)
            .map((c) => (
              <Link
                key={c.id}
                href={`/category/${c.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-text-muted transition-colors hover:border-accent hover:text-accent"
              >
                {c.icon} {c.name}
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
