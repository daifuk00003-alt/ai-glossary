import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/data/terms";
import { categories } from "@/data/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ai-glossary.example.com";
  const staticPaths = ["", "/glossary", "/search", "/ranking", "/graph", "/my-glossary", "/about"];

  const staticEntries = staticPaths.map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));

  const termEntries = getAllSlugs().map((slug) => ({
    url: `${base}/glossary/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryEntries = categories.map((c) => ({
    url: `${base}/category/${c.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...termEntries, ...categoryEntries];
}
