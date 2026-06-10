import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import FlashCardDeck from "@/components/flashcard/FlashCardDeck";

export const metadata: Metadata = {
  title: "フラッシュカード学習",
  description: "マイ単語帳の用語をフラッシュカードで反復学習。",
};

export default function FlashCardPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav className="mb-6 flex items-center gap-2 text-xs text-text-muted">
        <Link href="/my-glossary" className="hover:text-accent">マイ単語帳</Link>
        <span>/</span>
        <span className="text-text-primary">フラッシュカード学習</span>
      </nav>
      <h1 className="mb-6 flex items-center gap-2 text-2xl font-bold text-text-primary">
        🎴 フラッシュカード学習
      </h1>
      <Suspense fallback={<div className="text-center text-text-muted">読み込み中...</div>}>
        <FlashCardDeck />
      </Suspense>
    </div>
  );
}
