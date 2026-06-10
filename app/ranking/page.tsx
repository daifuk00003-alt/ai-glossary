import type { Metadata } from "next";
import RankingTable from "@/components/ranking/RankingTable";
import { getRanking } from "@/lib/ranking";
import type { RankingPeriod } from "@/types/glossary";

export const metadata: Metadata = {
  title: "人気・急上昇ランキング",
  description: "よく読まれているAI用語の週間・月間・日間ランキングと急上昇ワード。",
};

export const revalidate = 3600;

export default function RankingPage() {
  const initial: Record<RankingPeriod, ReturnType<typeof getRanking>> = {
    weekly: getRanking("weekly", 30),
    monthly: getRanking("monthly", 30),
    daily: getRanking("daily", 30),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <header className="mb-8">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-text-primary sm:text-3xl">
          🔥 人気ランキング
        </h1>
        <p className="mt-2 text-sm text-text-muted">
          よく読まれている用語のランキングです。急上昇ワードもチェックできます。
        </p>
      </header>
      <RankingTable initial={initial} />
    </div>
  );
}
