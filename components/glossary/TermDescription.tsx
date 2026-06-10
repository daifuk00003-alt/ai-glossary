"use client";

import { Fragment } from "react";
import { getTerm } from "@/data/terms";
import InlineTermPopup from "./InlineTermPopup";
import FuriganaText from "@/components/furigana/FuriganaText";

// description 内の [[slug]] を InlineTermPopup に置換してレンダリング。
// それ以外のテキストは FuriganaText でふりがな対応。
export default function TermDescription({
  text,
  furigana,
}: {
  text: string;
  furigana: boolean;
}) {
  const parts = text.split(/(\[\[[^\]]+\]\])/g);

  return (
    <p className="text-[15px] leading-[2] text-text-primary">
      {parts.map((part, i) => {
        const match = part.match(/^\[\[([^\]]+)\]\]$/);
        if (match) {
          const term = getTerm(match[1]);
          if (term) {
            return <InlineTermPopup key={i} term={term} />;
          }
          return <Fragment key={i}>{match[1]}</Fragment>;
        }
        return <FuriganaText key={i} text={part} enabled={furigana} />;
      })}
    </p>
  );
}
