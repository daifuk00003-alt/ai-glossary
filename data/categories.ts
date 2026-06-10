import type { Category, CategoryId } from "@/types/glossary";

export const categories: Category[] = [
  {
    id: "ai-basics",
    name: "AI基礎",
    icon: "🧠",
    description: "人工知能全般の基本概念",
    color: "#3b82f6",
  },
  {
    id: "machine-learning",
    name: "機械学習",
    icon: "📊",
    description: "MLの手法・アルゴリズム",
    color: "#8b5cf6",
  },
  {
    id: "deep-learning",
    name: "深層学習",
    icon: "🕸️",
    description: "ディープラーニング関連",
    color: "#ec4899",
  },
  {
    id: "nlp",
    name: "自然言語処理",
    icon: "💬",
    description: "テキスト・言語AI関連",
    color: "#14b8a6",
  },
  {
    id: "llm",
    name: "大規模言語モデル",
    icon: "🤖",
    description: "LLM・GPT・Claude関連",
    color: "#f59e0b",
  },
  {
    id: "computer-vision",
    name: "コンピュータビジョン",
    icon: "👁️",
    description: "画像・映像認識関連",
    color: "#06b6d4",
  },
  {
    id: "prompt-engineering",
    name: "プロンプトエンジニアリング",
    icon: "✏️",
    description: "プロンプト設計・手法",
    color: "#a3e635",
  },
  {
    id: "ai-ethics",
    name: "AI倫理・安全性",
    icon: "⚖️",
    description: "バイアス・フェアネス等",
    color: "#f43f5e",
  },
  {
    id: "infrastructure",
    name: "AIインフラ",
    icon: "⚙️",
    description: "GPU・クラウド・MLOps",
    color: "#64748b",
  },
  {
    id: "data-science",
    name: "データサイエンス",
    icon: "📈",
    description: "データ分析・前処理",
    color: "#22c55e",
  },
  {
    id: "reinforcement-learning",
    name: "強化学習",
    icon: "🎮",
    description: "RL・報酬・エージェント",
    color: "#eab308",
  },
  {
    id: "generative-ai",
    name: "生成AI",
    icon: "🎨",
    description: "画像・音声・動画生成AI",
    color: "#d946ef",
  },
  {
    id: "claude-specific",
    name: "Claude関連",
    icon: "✦",
    description: "Claude固有の機能・概念",
    color: "#f97316",
  },
  {
    id: "agents",
    name: "RAG・エージェント",
    icon: "🤝",
    description: "検索拡張生成・自律エージェント・ツール連携",
    color: "#0ea5e9",
  },
  {
    id: "evaluation",
    name: "評価・品質",
    icon: "🎯",
    description: "ベンチマーク・評価指標・生成パラメータ",
    color: "#84cc16",
  },
  {
    id: "applications",
    name: "活用・アプリ",
    icon: "🚀",
    description: "実務での応用・AIアプリケーション",
    color: "#fb7185",
  },
  {
    id: "ecosystem",
    name: "ツール・モデル・企業",
    icon: "📦",
    description: "主要な企業・モデル・ツール・データセット",
    color: "#94a3b8",
  },
];

export const categoryMap: Record<CategoryId, Category> = categories.reduce(
  (acc, c) => {
    acc[c.id] = c;
    return acc;
  },
  {} as Record<CategoryId, Category>,
);

export function getCategory(id: CategoryId): Category | undefined {
  return categoryMap[id];
}
