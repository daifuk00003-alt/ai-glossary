import Link from "next/link";
import SearchBar from "@/components/search/SearchBar";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="font-mono text-6xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-2xl font-bold text-text-primary">ページが見つかりません</h1>
      <p className="mt-2 text-sm text-text-muted">
        お探しの用語やページは存在しないか、移動された可能性があります。
        検索して探してみましょう。
      </p>
      <div className="mt-8 w-full">
        <SearchBar />
      </div>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 text-sm text-accent hover:underline"
      >
        ← ホームに戻る
      </Link>
    </div>
  );
}
