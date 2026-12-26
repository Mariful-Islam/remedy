import { PublicPageGuide } from "@/components/public/public-page-guide";
import { SharePage } from "@/components/public/share-page";
import { translator } from "@/lib/preferences";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { prisma } from "@/lib/db";
import { listPosts, readPage } from "@/lib/content";
import { ArticleGrid, Pagination } from "@/components/public/article-grid";
import { pathPart } from "@/lib/site";
const getKeyword = cache((slug: string) => prisma.keyword.findUnique({ where: { slug } }));

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
};
export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const { page } = await searchParams;
  const keyword = await getKeyword(slug);
  if (!keyword) return { robots: { index: false } };
  const p = readPage(page);
  return {
    title: "Articles Tagged " + keyword.name,
    description: "Articles tagged " + keyword.name + ".",
    alternates: {
      canonical: "/keyword/" + pathPart(slug) + (p > 1 ? "?page=" + p : ""),
    },
  };
}
export default async function KeywordPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { page } = await searchParams;
  const keyword = await getKeyword(slug);
  if (!keyword) notFound();
  const t = await translator();
  const result = await listPosts(
    { keywords: { some: { id: keyword.id } } },
    readPage(page),
  );
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <p className="mb-2 text-sm font-semibold text-moss">{t("Keyword", "কীওয়ার্ড")}</p>
      <h1 className="mb-8 font-serif text-4xl font-bold text-forest">
        {keyword.name}
      </h1>
      <ArticleGrid posts={result.posts} />
      <Pagination
        page={result.page}
        pages={result.pages}
        base={"/keyword/" + pathPart(slug)}
      />
      <PublicPageGuide page="keyword" subject={keyword.name} />
      <SharePage path={"/keyword/" + pathPart(slug) + (result.page > 1 ? "?page=" + result.page : "")} title={keyword.name} />
    </section>
  );
}
