// =========================================================
// AI用語集サイト — 型定義
// =========================================================

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type CategoryId =
  | "ai-basics"
  | "machine-learning"
  | "deep-learning"
  | "nlp"
  | "llm"
  | "computer-vision"
  | "prompt-engineering"
  | "ai-ethics"
  | "infrastructure"
  | "data-science"
  | "reinforcement-learning"
  | "generative-ai"
  | "claude-specific"
  | "agents"
  | "evaluation"
  | "applications"
  | "ecosystem";

export interface Example {
  title: string;
  body: string;
}

export interface Reference {
  label: string;
  url: string;
}

export interface GlossaryTerm {
  id: string;
  slug: string;
  name_ja: string;
  name_en: string;
  reading: string; // 読み仮名(ひらがな)
  category: CategoryId[];
  difficulty: Difficulty;
  summary: string; // 概要(50〜100字)
  description: string; // 詳細説明(本文・[[slug]]で内部リンク)
  examples: Example[];
  related_terms: string[]; // 関連用語のslug配列
  tags: string[];
  references: Reference[];
  created_at: string;
  updated_at: string;
  view_count?: number;
}

export interface Category {
  id: CategoryId;
  name: string;
  icon: string; // 絵文字アイコン
  description: string;
  color: string; // グラフ・カードのアクセント色
}

// グラフ
export interface GraphNode {
  id: string;
  name_ja: string;
  category: CategoryId;
  difficulty: Difficulty;
}
export interface GraphEdge {
  source: string;
  target: string;
  weight: number; // 1〜5
}
export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

// ランキング
export type Trend = "up" | "down" | "new" | "stable";
export type RankingPeriod = "daily" | "weekly" | "monthly";
export interface RankingEntry {
  rank: number;
  slug: string;
  name_ja: string;
  name_en: string;
  category: CategoryId;
  difficulty: Difficulty;
  view_count: number;
  trend: Trend;
  trend_diff: number;
  trending?: boolean; // 急上昇フラグ
}

// マイ単語帳
export type LearningStatus = "unlearned" | "learning" | "learned";
export interface MyGlossaryItem {
  slug: string;
  name_ja: string;
  name_en: string;
  category: CategoryId;
  difficulty: Difficulty;
  status: LearningStatus;
  added_at: string;
  last_studied_at?: string;
}
export interface MyGlossaryStore {
  items: MyGlossaryItem[];
  updated_at: string;
}

// フラッシュカード
export type FlashCardResult = "ok" | "retry" | "skipped";
export interface FlashCardSession {
  deck: string[];
  current_index: number;
  results: Record<string, FlashCardResult>;
  started_at: string;
  completed_at?: string;
}

// 修正提案
export type SuggestionType = "wrong" | "outdated" | "unclear" | "example" | "other";
export interface SuggestionInput {
  term_slug: string;
  type: SuggestionType;
  body: string;
  contact?: string;
}

// チャットボット
export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
export interface ChatRelatedTerm {
  slug: string;
  name_ja: string;
}
export interface ChatResponse {
  reply: string;
  related_terms: ChatRelatedTerm[];
  found_in_glossary: boolean;
  glossary_slug?: string;
}
