import type { Metadata } from "next";
import SearchResults from "@/components/search/SearchResults";

export const metadata: Metadata = {
  title: "検索",
  description: "AI用語を全文検索。用語名・読み・説明文・タグから探せます。",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <SearchResults initialQuery={q ?? ""} />
    </div>
  );
}
