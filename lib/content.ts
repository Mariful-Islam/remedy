import "server-only";
import { prisma } from "./db";
import { Prisma } from "@prisma/client";
import { cache } from "react";
import { unstable_cache } from "next/cache";
export const postInclude = {
  category: true,
  keywords: true,
} satisfies Prisma.PostInclude;
export type Article = Prisma.PostGetPayload<{ include: typeof postInclude }>;
export const published = {
  status: "PUBLISHED",
  publishedAt: { not: null },
} satisfies Prisma.PostWhereInput;
export const publicContentTag = "public-content";
const publicCache = { tags: [publicContentTag], revalidate: 300 };

export const getCategories = cache(unstable_cache(
  () => prisma.category.findMany({
    select: { id: true, parentId: true, name: true, slug: true, description: true, nameBn: true, descriptionBn: true },
    orderBy: { name: "asc" },
  }),
  ["public-categories"],
  publicCache,
));

export const articleCardSelect = {
  id: true,
  slug: true,
  title: true,
  excerpt: true,
  titleBn: true,
  excerptBn: true,
  bodyBn: true,
  coverImage: true,
  coverAlt: true,
  publishedAt: true,
  createdAt: true,
  contentHtml: true,
  category: { select: { slug: true, name: true, nameBn: true } },
} satisfies Prisma.PostSelect;

export type ArticleCardPost = Omit<
  Prisma.PostGetPayload<{ select: typeof articleCardSelect }>,
  "publishedAt" | "createdAt"
> & { publishedAt: Date | string | null; createdAt: Date | string };

export const getHomePosts = unstable_cache(
  async () => {
    const [featured, latest] = await Promise.all([
      prisma.post.findMany({
        where: { ...published, featured: true },
        select: articleCardSelect,
        orderBy: [{ publishedAt: "desc" }, { id: "desc" }],
        take: 3,
      }),
      prisma.post.findMany({
        where: published,
        select: articleCardSelect,
        orderBy: [{ publishedAt: "desc" }, { id: "desc" }],
        take: 6,
      }),
    ]);
    const serialize = (post: Prisma.PostGetPayload<{ select: typeof articleCardSelect }>) => ({
      ...post,
      publishedAt: post.publishedAt?.toISOString() ?? null,
      createdAt: post.createdAt.toISOString(),
    });
    return { featured: featured.map(serialize), latest: latest.map(serialize) };
  },
  ["public-home-posts"],
  publicCache,
);
export function descendantIds(
  id: string,
  categories: { id: string; parentId: string | null }[],
) {
  const result = new Set([id]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const c of categories)
      if (c.parentId && result.has(c.parentId) && !result.has(c.id)) {
        result.add(c.id);
        changed = true;
      }
  }
  return [...result];
}
export function categoryPath<T extends {
    id: string;
    parentId: string | null;
    name: string;
    slug: string;
  }>(id: string, categories: T[]) {
  const paths: typeof categories = [];
  const seen = new Set<string>();
  let cur = categories.find((c) => c.id === id);
  while (cur && !seen.has(cur.id)) {
    paths.unshift(cur);
    seen.add(cur.id);
    cur = categories.find((c) => c.id === cur?.parentId);
  }
  return paths;
}
export async function listPosts(
  where: Prisma.PostWhereInput = {},
  page = 1,
  size = 12,
  sort: "newest" | "oldest" | "title" = "newest",
) {
  const filter = { AND: [published, where] };
  const count = await prisma.post.count({ where: filter });
  const pages = Math.max(1, Math.ceil(count / size));
  const current = Math.max(1, Math.min(page, pages));
  const posts = await prisma.post.findMany({
    where: filter,
    select: articleCardSelect,
    orderBy: sort === "oldest"
      ? [{ publishedAt: "asc" }, { id: "asc" }]
      : sort === "title"
        ? [{ title: "asc" }, { id: "asc" }]
        : [{ publishedAt: "desc" }, { id: "desc" }],
    skip: (current - 1) * size,
    take: size,
  });
  return { posts, count, pages, page: current };
}
export const readPage = (value: string | undefined) => {
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 ? n : 1;
};
