import type { GlossaryTerm } from "@/types/glossary";
import { basicsTerms } from "./terms-basics";
import { llmTerms } from "./terms-llm";
import { promptTerms } from "./terms-prompt";
import { genaiTerms } from "./terms-genai";
import { agentsTerms } from "./terms-agents";
import { evaluationTerms } from "./terms-evaluation";
import { infraTerms } from "./terms-infra";
import { safetyTerms } from "./terms-safety";
import { appsTerms } from "./terms-apps";
import { ecosystemTerms } from "./terms-ecosystem";

// カテゴリ別バッチの集約。仕様書のAI用語300語リストに基づく追加分。
export const extraTerms: GlossaryTerm[] = [
  ...basicsTerms,
  ...llmTerms,
  ...promptTerms,
  ...genaiTerms,
  ...agentsTerms,
  ...evaluationTerms,
  ...infraTerms,
  ...safetyTerms,
  ...appsTerms,
  ...ecosystemTerms,
];
