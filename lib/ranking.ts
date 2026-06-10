import { terms } from "@/data/terms";
import type { RankingEntry, RankingPeriod, Trend } from "@/types/glossary";

// 初期フェーズではview_countベースの擬似ランキングを生成する。
// 将来的にはVercel Analytics / Supabaseの実アクセス数で置き換える。

// 決定的な擬似乱数(slugベース)— 期間ごとに変動を演出
function seeded(slug: string, salt: number): number {
  let h = salt;
  for (let i = 0; i < slug.length; i++) {
    h = (h * 31 + slug.charCodeAt(i)) % 100000;
  }
  return (h % 1000) / 1000;
}

const PERIOD_SALT: Record<RankingPeriod, number> = {
  daily: 7,
  weekly: 13,
  monthly: 29,
};

export function getRanking(period: RankingPeriod, limit = 50): RankingEntry[] {
  const salt = PERIOD_SALT[period];

  const scored = terms.map((t) => {
    const base = t.view_count ?? 0;
    // 期間による変動係数
    const variation = 0.6 + seeded(t.slug, salt) * 0.8;
    const count = Math.round(base * variation);
    // 前回順位との差分(擬似)
    const trendSeed = seeded(t.slug + period, salt);
    return { term: t, count, trendSeed };
  });

  scored.sort((a, b) => b.count - a.count);

  return scored.slice(0, limit).map((s, i) => {
    const rank = i + 1;
    let trend: Trend;
    let trend_diff: number;

    if (s.trendSeed > 0.85) {
      trend = "new";
      trend_diff = 0;
    } else if (s.trendSeed > 0.55) {
      trend = "up";
      trend_diff = Math.ceil(s.trendSeed * 5);
    } else if (s.trendSeed > 0.3) {
      trend = "down";
      trend_diff = Math.ceil((0.55 - s.trendSeed) * 8);
    } else {
      trend = "stable";
      trend_diff = 0;
    }

    // 急上昇判定: トレンドが up/new かつ上位
    const trending = (trend === "up" && trend_diff >= 3) || trend === "new";

    return {
      rank,
      slug: s.term.slug,
      name_ja: s.term.name_ja,
      name_en: s.term.name_en,
      category: s.term.category[0],
      difficulty: s.term.difficulty,
      view_count: s.count,
      trend,
      trend_diff,
      trending,
    };
  });
}

export function getTrending(period: RankingPeriod = "weekly", limit = 10): RankingEntry[] {
  return getRanking(period, 50)
    .filter((r) => r.trending)
    .slice(0, limit);
}
