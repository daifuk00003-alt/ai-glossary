import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getTerm, getAllSlugs } from "@/data/terms";
import { getRelatedTerms } from "@/lib/glossary";
import TermDetailView from "@/components/glossary/TermDetailView";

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
  if (!term) return { title: "用語が見つかりません" };
  return {
    title: `${term.name_ja}(${term.name_en})とは?`,
    description: term.summary,
    openGraph: {
      title: `${term.name_ja}(${term.name_en})とは? | AI用語辞典`,
      description: term.summary,
      type: "article",
    },
  };
}

export default async function TermDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const term = getTerm(slug);
  if (!term) notFound();

  const related = getRelatedTerms(slug);

  // JSON-LD 構造化データ (DefinedTerm)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term.name_ja,
    alternateName: term.name_en,
    description: term.summary,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "AI用語辞典",
    },
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* パンくず */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-text-muted">
        <Link href="/" className="hover:text-accent">ホーム</Link>
        <span>/</span>
        <Link href="/glossary" className="hover:text-accent">用語一覧</Link>
        <span>/</span>
        <span className="text-text-primary">{term.name_ja}</span>
      </nav>

      <TermDetailView term={term} related={related} />

      <div className="mt-10 border-t border-border pt-6">
        <Link href="/glossary" className="inline-flex items-center gap-2 text-sm text-accent hover:underline">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          用語一覧に戻る
        </Link>
      </div>
    </div>
  );
}
