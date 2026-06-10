"use client";

export default function FuriganaToggle({
  enabled,
  onChange,
}: {
  enabled: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      aria-pressed={enabled}
      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
        enabled
          ? "border-accent bg-accent/10 text-accent"
          : "border-border text-text-muted hover:bg-surface-hover hover:text-text-primary"
      }`}
    >
      <span className="font-mono text-xs leading-none">
        <ruby>
          振<rt className="!text-[0.6em]">ふ</rt>
        </ruby>
        /A
      </span>
      ふりがな {enabled ? "ON" : "OFF"}
    </button>
  );
}
