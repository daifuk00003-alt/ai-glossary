"use client";

import { useSearchParams } from "next/navigation";
import type { GraphData } from "@/types/glossary";
import TermGraph from "./TermGraph";

export default function GraphPageClient({
  data,
  viewCounts,
}: {
  data: GraphData;
  viewCounts: Record<string, number>;
}) {
  const searchParams = useSearchParams();
  const focus = searchParams.get("focus") ?? undefined;

  return <TermGraph data={data} viewCounts={viewCounts} focusSlug={focus} />;
}
