import "server-only";
import { prisma } from "@/lib/db";
import { categoryPath } from "./content";
export async function formOptions() {
  const [categories, keywords] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.keyword.findMany({
      orderBy: { name: "asc" },
      select: { name: true },
    }),
  ]);
  return {
    categories: categories
      .map((c) => ({
        id: c.id,
        label: categoryPath(c.id, categories)
          .map((p) => p.name)
          .join(" / "),
      }))
      .sort((a, b) => a.label.localeCompare(b.label)),
    keywords: keywords.map((k) => k.name),
  };
}
