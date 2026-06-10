import type { Difficulty } from "@/types/glossary";

const config: Record<Difficulty, { label: string; color: string; bg: string }> = {
  beginner: { label: "初級", color: "var(--beginner)", bg: "color-mix(in srgb, var(--beginner) 15%, transparent)" },
  intermediate: { label: "中級", color: "var(--intermediate)", bg: "color-mix(in srgb, var(--intermediate) 15%, transparent)" },
  advanced: { label: "上級", color: "var(--advanced)", bg: "color-mix(in srgb, var(--advanced) 15%, transparent)" },
};

export default function DifficultyBadge({
  difficulty,
  size = "sm",
}: {
  difficulty: Difficulty;
  size?: "sm" | "md";
}) {
  const c = config[difficulty];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"
      }`}
      style={{ color: c.color, backgroundColor: c.bg }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c.color }} />
      {c.label}
    </span>
  );
}
