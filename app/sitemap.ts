import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";
import { published } from "@/lib/content";
import { absoluteUrl, pathPart } from "@/lib/site";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories, keywords] = await Promise.all([
    prisma.post.findMany({
      where: published,
      select: { slug: true, updatedAt: true },
    }),
    prisma.category.findMany({ select: { slug: true } }),
    prisma.keyword.findMany({
      where: { posts: { some: published } },
      select: { slug: true },
    }),
  ]);
  return [
    { url: absoluteUrl("/") },
    { url: absoluteUrl("/search") },
    { url: absoluteUrl("/editorial-policy") },
    ...posts.map((p) => ({
      url: absoluteUrl("/articles/" + pathPart(p.slug)),
      lastModified: p.updatedAt,
    })),
    ...categories.map((c) => ({
      url: absoluteUrl("/category/" + pathPart(c.slug)),
    })),
    ...keywords.map((k) => ({
      url: absoluteUrl("/keyword/" + pathPart(k.slug)),
    })),
  ];
}
