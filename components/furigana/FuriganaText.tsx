"use client";

import { useEffect, useState } from "react";

// kuromoji.js をブラウザで遅延ロードし、辞書はjsDelivr CDNから取得する。
// (ローカルにDICTファイルを置かずに済む)
const DIC_PATH = "https://cdn.jsdelivr.net/npm/kuromoji@0.1.2/dict/";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let tokenizerPromise: Promise<any> | null = null;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getTokenizer(): Promise<any> {
  if (tokenizerPromise) return tokenizerPromise;
  tokenizerPromise = new Promise((resolve, reject) => {
    import("kuromoji")
      .then((mod) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const kuromoji = (mod as any).default ?? mod;
        kuromoji.builder({ dicPath: DIC_PATH }).build((err: Error, tokenizer: unknown) => {
          if (err) reject(err);
          else resolve(tokenizer);
        });
      })
      .catch(reject);
  });
  return tokenizerPromise;
}

// カタカナ → ひらがな
function kataToHira(s: string): string {
  return s.replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
}

const hasKanji = (s: string) => /[一-龯]/.test(s);

interface RubySeg {
  surface: string;
  reading?: string;
}

export default function FuriganaText({
  text,
  enabled,
  className,
}: {
  text: string;
  enabled: boolean;
  className?: string;
}) {
  const [segments, setSegments] = useState<RubySeg[] | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!enabled) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSegments(null);
      return;
    }
    let cancelled = false;
    setLoading(true);
    getTokenizer()
      .then((tokenizer) => {
        if (cancelled) return;
        const tokens = tokenizer.tokenize(text);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const segs: RubySeg[] = tokens.map((t: any) => {
          const surface = t.surface_form as string;
          const reading = t.reading && t.reading !== "*" ? kataToHira(t.reading) : undefined;
          if (reading && hasKanji(surface) && reading !== surface) {
            return { surface, reading };
          }
          return { surface };
        });
        setSegments(segs);
      })
      .catch(() => {
        if (!cancelled) setSegments(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [text, enabled]);

  if (!enabled || !segments) {
    return (
      <span className={className}>
        {text}
        {enabled && loading && <span className="ml-1 animate-pulse text-xs text-text-muted">(ふりがな付与中…)</span>}
      </span>
    );
  }

  return (
    <span className={className}>
      {segments.map((seg, i) =>
        seg.reading ? (
          <ruby key={i}>
            {seg.surface}
            <rt>{seg.reading}</rt>
          </ruby>
        ) : (
          <span key={i}>{seg.surface}</span>
        ),
      )}
    </span>
  );
}
