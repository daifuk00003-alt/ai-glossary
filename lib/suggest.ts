import { getTerm } from "@/data/terms";
import type { SuggestionInput, SuggestionType } from "@/types/glossary";

export const SUGGESTION_TYPES: { value: SuggestionType; label: string; desc: string }[] = [
  { value: "wrong", label: "内容が間違っている", desc: "説明・定義の誤り" },
  { value: "outdated", label: "情報が古い", desc: "最新情報への更新が必要" },
  { value: "unclear", label: "わかりにくい・説明を改善してほしい", desc: "説明の改善提案" },
  { value: "example", label: "具体例を追加してほしい", desc: "具体例の追加リクエスト" },
  { value: "other", label: "その他", desc: "上記以外の提案" },
];

const BANNED_WORDS = ["http://", "https://", "<script", "viagra", "casino"];

export const BODY_MIN = 10;
export const BODY_MAX = 1000;

export interface ValidationResult {
  ok: boolean;
  error?: string;
}

export function validateSuggestion(input: Partial<SuggestionInput>): ValidationResult {
  if (!input.term_slug || !getTerm(input.term_slug)) {
    return { ok: false, error: "対象の用語が存在しません。" };
  }
  if (!input.type || !SUGGESTION_TYPES.some((t) => t.value === input.type)) {
    return { ok: false, error: "提案の種類を選択してください。" };
  }
  const body = (input.body ?? "").trim();
  if (body.length < BODY_MIN) {
    return { ok: false, error: `提案内容は${BODY_MIN}文字以上で入力してください。` };
  }
  if (body.length > BODY_MAX) {
    return { ok: false, error: `提案内容は${BODY_MAX}文字以内で入力してください。` };
  }
  const lower = body.toLowerCase();
  if (BANNED_WORDS.some((w) => lower.includes(w))) {
    return { ok: false, error: "不適切な内容が含まれている可能性があります。" };
  }
  if (input.contact && input.contact.trim()) {
    const email = input.contact.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, error: "メールアドレスの形式が正しくありません。" };
    }
  }
  return { ok: true };
}
