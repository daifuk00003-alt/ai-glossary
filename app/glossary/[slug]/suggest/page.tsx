import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getTerm, getAllSlugs } from "@/data/terms";
import SuggestForm from "@/components/suggest/SuggestForm";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const term = getTerm(slug);
  return {
    title: term ? `${term.name_ja}への改善提案` : "改善提案",
    robots: { index: false },
  };
}

export default async function SuggestPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const term = getTerm(slug);
  if (!term) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <nav className="mb-6 flex items-center gap-2 text-xs text-text-muted">
        <Link href="/glossary" className="hover:text-accent">用語一覧</Link>
        <span>/</span>
        <Link href={`/glossary/${slug}`} className="hover:text-accent">{term.name_ja}</Link>
        <span>/</span>
        <span className="text-text-primary">改善提案</span>
      </nav>
      <SuggestForm term={term} />
    </div>
  );
}
