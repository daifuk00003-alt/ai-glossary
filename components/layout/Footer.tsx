import Link from "next/link";
import { categories } from "@/data/categories";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 font-bold">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-white">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a4 4 0 0 1 4 4 4 4 0 0 1-1 2.6A4 4 0 0 1 18 12a4 4 0 0 1-3 3.9V18a3 3 0 0 1-6 0v-2.1A4 4 0 0 1 6 12a4 4 0 0 1 3-3.4A4 4 0 0 1 8 6a4 4 0 0 1 4-4z" />
                </svg>
              </span>
              AI用語辞典
            </div>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Claude・AIの専門用語をわかりやすく。
              <br />
              わからない言葉をその場で。
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-text-primary">メニュー</h3>
            <ul className="space-y-2 text-sm text-text-muted">
              <li><Link href="/glossary" className="hover:text-accent">用語一覧</Link></li>
              <li><Link href="/search" className="hover:text-accent">検索</Link></li>
              <li><Link href="/ranking" className="hover:text-accent">人気ランキング</Link></li>
              <li><Link href="/graph" className="hover:text-accent">用語関係グラフ</Link></li>
              <li><Link href="/my-glossary" className="hover:text-accent">マイ単語帳</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="mb-3 text-sm font-bold text-text-primary">カテゴリ</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-text-muted sm:grid-cols-3">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}`} className="hover:text-accent">
                    {c.icon} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-text-muted sm:flex-row">
          <p>© 2026 AI用語辞典. すべての用語解説は学習目的で提供されています。</p>
          <p className="font-mono">Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
