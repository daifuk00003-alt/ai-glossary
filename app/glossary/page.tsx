import type { Metadata } from "next";
import GlossaryBrowser from "@/components/glossary/GlossaryBrowser";

export const metadata: Metadata = {
  title: "用語一覧",
  description: "AI・Claude関連の専門用語を50音順・アルファベット順・カテゴリ・難易度で絞り込んで探せます。",
};

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary sm:text-3xl">用語一覧</h1>
        <p className="mt-2 text-sm text-text-muted">
          AI・機械学習・Claudeの専門用語を、索引・カテゴリ・難易度で探せます。
        </p>
      </header>
      <GlossaryBrowser />
    </div>
  );
}
