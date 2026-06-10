"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getTerm } from "@/data/terms";
import { getMyGlossary, setStatus } from "@/lib/my-glossary";
import type { FlashCardResult, GlossaryTerm } from "@/types/glossary";
import DifficultyBadge from "@/components/glossary/DifficultyBadge";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function FlashCardDeck() {
  const searchParams = useSearchParams();
  const [deck, setDeck] = useState<GlossaryTerm[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState<Record<string, FlashCardResult>>({});
  const [finished, setFinished] = useState(false);

  // デッキ初期化
  useEffect(() => {
    const slugsParam = searchParams.get("slugs");
    let slugs: string[];
    if (slugsParam) {
      slugs = slugsParam.split(",").filter(Boolean);
    } else {
      slugs = getMyGlossary().map((i) => i.slug);
    }
    const terms = slugs.map((s) => getTerm(s)).filter((t): t is GlossaryTerm => Boolean(t));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDeck(terms);
  }, [searchParams]);

  const current = deck[index];

  const advance = useCallback(
    (result: FlashCardResult) => {
      if (!current) return;
      const newResults = { ...results, [current.slug]: result };
      setResults(newResults);
      // 学習状況を自動更新
      if (result === "ok") setStatus(current.slug, "learned");
      else if (result === "retry") setStatus(current.slug, "learning");

      if (index + 1 >= deck.length) {
        setFinished(true);
      } else {
        setIndex((i) => i + 1);
        setFlipped(false);
      }
    },
    [current, index, deck.length, results],
  );

  const goPrev = useCallback(() => {
    if (index > 0) {
      setIndex((i) => i - 1);
      setFlipped(false);
    }
  }, [index]);

  const reshuffle = () => {
    setDeck((d) => shuffle(d));
    setIndex(0);
    setFlipped(false);
    setResults({});
    setFinished(false);
  };

  // キーボード操作
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (finished) return;
      if (e.code === "Space") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") advance("skipped");
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key.toLowerCase() === "g") advance("ok");
      else if (e.key.toLowerCase() === "r") advance("retry");
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [advance, goPrev, finished]);

  if (deck.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface p-12 text-center">
        <p className="text-4xl">🎴</p>
        <p className="mt-4 font-bold text-text-primary">学習する用語がありません</p>
        <p className="mt-2 text-sm text-text-muted">マイ単語帳に用語を追加してから学習を始めましょう。</p>
        <Link href="/my-glossary" className="mt-5 inline-block rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white">
          マイ単語帳へ
        </Link>
      </div>
    );
  }

  if (finished) {
    const okCount = Object.values(results).filter((r) => r === "ok").length;
    const retryTerms = deck.filter((t) => results[t.slug] === "retry");
    const rate = Math.round((okCount / deck.length) * 100);
    return (
      <div className="rounded-2xl border border-border bg-surface p-8">
        <h2 className="text-center text-2xl font-bold text-text-primary">学習完了! 🎉</h2>
        <div className="my-6 flex justify-center gap-8 text-center">
          <div>
            <p className="text-3xl font-bold text-beginner">{okCount}</p>
            <p className="text-xs text-text-muted">わかった</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-intermediate">{retryTerms.length}</p>
            <p className="text-xs text-text-muted">もう一度</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-accent">{rate}%</p>
            <p className="text-xs text-text-muted">正答率</p>
          </div>
        </div>

        {retryTerms.length > 0 && (
          <div className="mb-6">
            <p className="mb-2 text-sm font-bold text-text-muted">復習したい用語</p>
            <div className="flex flex-wrap gap-2">
              {retryTerms.map((t) => (
                <Link key={t.slug} href={`/glossary/${t.slug}`} className="rounded-full border border-border px-3 py-1 text-sm text-accent hover:bg-accent/10">
                  {t.name_ja}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3">
          <button onClick={reshuffle} className="rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white">
            もう一度学習
          </button>
          {retryTerms.length > 0 && (
            <Link
              href={`/my-glossary/flashcard?slugs=${retryTerms.map((t) => t.slug).join(",")}`}
              onClick={() => { setFinished(false); }}
              className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text-primary hover:border-accent"
            >
              「もう一度」だけ復習
            </Link>
          )}
          <Link href="/my-glossary" className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text-primary hover:border-accent">
            単語帳に戻る
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* 進捗 */}
      <div className="mb-4 flex items-center justify-between text-sm">
        <span className="font-medium text-text-primary">
          {index + 1} / {deck.length}枚
        </span>
        <button onClick={reshuffle} className="text-text-muted hover:text-accent">🔀 シャッフル</button>
      </div>
      <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-surface">
        <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${((index + 1) / deck.length) * 100}%` }} />
      </div>

      {/* カード */}
      <div
        onClick={() => setFlipped((f) => !f)}
        className="relative mx-auto mb-6 h-72 w-full max-w-lg cursor-pointer [perspective:1200px]"
      >
        <div
          className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
          style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
        >
          {/* 表 */}
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-border bg-surface p-8 text-center [backface-visibility:hidden]">
            <DifficultyBadge difficulty={current.difficulty} size="md" />
            <p className="mt-4 text-2xl font-bold text-text-primary">{current.name_ja}</p>
            <p className="mt-1 font-mono text-sm text-text-muted">{current.name_en}</p>
            <p className="mt-8 text-xs text-text-muted">[タップして裏返す]</p>
          </div>
          {/* 裏 */}
          <div className="absolute inset-0 flex flex-col items-center justify-center overflow-auto rounded-2xl border border-accent/40 bg-accent/5 p-8 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p className="text-sm font-bold text-accent">{current.name_ja}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-text-primary">{current.summary}</p>
          </div>
        </div>
      </div>

      {/* 操作 */}
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <button
          onClick={goPrev}
          disabled={index === 0}
          className="rounded-lg border border-border px-4 py-2 text-sm text-text-muted disabled:opacity-30"
        >
          ← 前へ
        </button>
        <div className="flex gap-2">
          <button
            onClick={() => advance("ok")}
            className="rounded-lg bg-beginner/15 px-5 py-2.5 text-sm font-medium text-beginner transition-colors hover:bg-beginner/25"
          >
            わかった ✓
          </button>
          <button
            onClick={() => advance("retry")}
            className="rounded-lg bg-intermediate/15 px-5 py-2.5 text-sm font-medium text-intermediate transition-colors hover:bg-intermediate/25"
          >
            もう一度 ↺
          </button>
        </div>
        <button
          onClick={() => advance("skipped")}
          className="rounded-lg border border-border px-4 py-2 text-sm text-text-muted hover:text-text-primary"
        >
          次へ →
        </button>
      </div>

      <p className="mt-6 text-center text-xs text-text-muted">
        キーボード: Space=裏返す / G=わかった / R=もう一度 / ←→=移動
      </p>
    </div>
  );
}
