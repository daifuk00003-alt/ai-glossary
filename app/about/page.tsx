import type { Metadata } from "next";
import Link from "next/link";
import { terms } from "@/data/terms";
import { categories } from "@/data/categories";

export const metadata: Metadata = {
  title: "このサイトについて",
  description: "AI用語辞典のコンセプトと使い方、収録カテゴリのご紹介。",
};

const features = [
  { icon: "🔍", title: "全文検索・表記ゆれ対応", desc: "用語名・読み・説明・タグを横断検索。「ニューラルネットワーク」と「ニューラルネット」のような表記ゆれにも対応します。" },
  { icon: "🪆", title: "入れ子式の解説", desc: "説明文中の専門用語にカーソルを合わせると、その場で簡単な説明がポップアップ。リンクで詳細にも飛べます。" },
  { icon: "🎴", title: "フラッシュカード学習", desc: "マイ単語帳に保存した用語を、3Dめくりのフラッシュカードで反復学習できます。" },
  { icon: "🕸️", title: "用語関係グラフ", desc: "用語同士のつながりをネットワーク図で可視化。関連概念をたどって体系的に理解できます。" },
  { icon: "🈁", title: "ふりがな表示", desc: "難しい漢字にワンタップでふりがなを付与。読み間違いなく学習を進められます。" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-text-primary">このサイトについて</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-text-muted">
          <span className="font-bold text-accent">「わからない言葉を、ここで終わらせる。」</span>
          <br />
          Claude・AIの専門用語を、初心者から上級者までわかりやすく解説する日本語辞典サイトです。
        </p>
      </header>

      <section className="mb-12 grid gap-4 sm:grid-cols-2">
        {features.map((f) => (
          <div key={f.title} className="rounded-xl border border-border bg-surface p-5">
            <p className="text-2xl">{f.icon}</p>
            <h2 className="mt-2 font-bold text-text-primary">{f.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-text-muted">{f.desc}</p>
          </div>
        ))}
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-text-primary">収録カテゴリ</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}`}
              className="flex items-center gap-2 rounded-lg border border-border bg-surface p-3 text-sm transition-colors hover:border-accent/50"
            >
              <span>{c.icon}</span>
              <span className="text-text-primary">{c.name}</span>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-text-muted">
          現在 <span className="font-bold text-accent">{terms.length}語</span> を収録 · 随時追加中
        </p>
      </section>

      <section className="rounded-2xl border border-border bg-surface p-6">
        <h2 className="mb-3 text-lg font-bold text-text-primary">ご協力のお願い</h2>
        <p className="text-sm leading-relaxed text-text-muted">
          各用語の説明に誤りや改善点を見つけられた場合は、用語詳細ページの「この説明を改善提案する」ボタンからお知らせください。
          コミュニティの力で、サイトの品質を継続的に高めていきます。
        </p>
        <Link
          href="/glossary"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white"
        >
          用語を探しはじめる →
        </Link>
      </section>
    </div>
  );
}
