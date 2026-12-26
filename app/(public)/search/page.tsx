import { PublicPageGuide } from "@/components/public/public-page-guide";
import { SharePage } from "@/components/public/share-page";
import { translator, preferences } from "@/lib/preferences";
import type { Metadata } from "next";
import { Search } from "lucide-react";
import { getCategories, listPosts, readPage } from "@/lib/content";
import { ArticleGrid, Pagination } from "@/components/public/article-grid";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

async function readFilters(searchParams: SearchParams) {
  const params = await searchParams;
  const value = (key: string) => {
    const entry = params[key];
    return Array.isArray(entry) ? entry[0] : entry;
  };
  const requestedSort = value("sort");
  const sort: "newest" | "oldest" | "title" =
    requestedSort === "oldest" || requestedSort === "title" ? requestedSort : "newest";
  return {
    q: (value("q") || "").trim().slice(0, 120),
    categorySlug: (value("category") || "").slice(0, 120),
    page: readPage(value("page")),
    sort,
  };
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const { q, categorySlug, sort, page } = await readFilters(searchParams);
  const filtered = q || categorySlug || sort !== "newest";
  return {
    title: q ? "Journal Search Results" : "Wellness Article Library",
    description: "Find NatureMedi articles on wellness, natural approaches and health literacy. Search by title, topic or keyword.",
    alternates: {
      canonical:
        "/search" + (!filtered && page > 1 ? "?page=" + page : ""),
    },
    robots: filtered ? { index: false, follow: true } : undefined,
  };
}
export default async function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const t = await translator();
  const { q, categorySlug, sort, page } = await readFilters(searchParams);
  const [categories, { lang }] = await Promise.all([getCategories(), preferences()]);
  const selectedCategory = categories.find((category) => category.slug === categorySlug);
  const where = {
    ...(q ? { OR: [
      { title: { contains: q, mode: "insensitive" as const } },
      { titleBn: { contains: q, mode: "insensitive" as const } },
      { excerptBn: { contains: q, mode: "insensitive" as const } },
      { category: { nameBn: { contains: q, mode: "insensitive" as const } } },
      { excerpt: { contains: q, mode: "insensitive" as const } },
      { keywords: { some: { name: { contains: q, mode: "insensitive" as const } } } },
      { category: { name: { contains: q, mode: "insensitive" as const } } },
    ] } : {}),
    ...(selectedCategory ? { categoryId: selectedCategory.id } : {}),
  };
  const result = await listPosts(
    where,
    page,
    12,
    sort,
  );
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <div className="mb-9 max-w-2xl">
        <h1 className="font-serif text-4xl font-bold text-forest sm:text-5xl">{t('Wellness article library', 'সুস্থতা বিষয়ক লেখার সংগ্রহ')}</h1>
        <p className="my-4 text-muted">{t('Discover our latest articles and explore topics that matter to you.', 'আমাদের সাম্প্রতিক লেখা পড়ুন এবং আপনার পছন্দের বিষয় খুঁজে নিন।')}</p>
        <form action="/search" className="flex flex-wrap gap-2">
          <select name="category" defaultValue={categorySlug} aria-label={t("Filter by topic", "বিষয় অনুযায়ী বাছাই করুন")} className="max-w-40 rounded-xl border border-stone-200 bg-white px-3 text-sm text-forest">
            <option value="">{t('All topics', 'সব বিষয়')}</option>
            {categories.map((category) => <option key={category.id} value={category.slug}>{lang === "bn" && category.nameBn ? category.nameBn : category.name}</option>)}
          </select>
          <select name="sort" defaultValue={sort} aria-label={t("Sort articles", "লেখা সাজান")} className="rounded-xl border border-stone-200 bg-white px-3 text-sm text-forest">
            <option value="newest">{t('Newest', 'নতুন আগে')}</option><option value="oldest">{t('Oldest', 'পুরোনো আগে')}</option><option value="title">{t('Title A–Z', 'শিরোনাম অনুযায়ী')}</option>
          </select>
          <Input
            name="q"
            defaultValue={q}
            placeholder={t("Search topics, articles or keywords", "বিষয়, লেখা বা কীওয়ার্ড খুঁজুন")}
            aria-label={t("Search articles", "লেখা খুঁজুন")}
          />
          <Button>
            <Search size={17} />
            {t("Search", "খুঁজুন")}
          </Button>
        </form>
      </div>
      <p className="mb-5 text-sm text-muted">
        {t(`${result.count} ${result.count === 1 ? "article" : "articles"}${q ? ` matching “${q}”` : ""}`, `${q ? `“${q}” অনুসন্ধানে ` : ""}${result.count.toLocaleString("bn-BD")}টি লেখা`)}
      </p>
      <ArticleGrid posts={result.posts} />
      <Pagination
        page={result.page}
        pages={result.pages}
        query={q}
        filters={{ category: categorySlug, sort: sort === "newest" ? undefined : sort }}
        base="/search"
      />
      <PublicPageGuide page="library" />
      <SharePage
        path={"/search" + (!q && !categorySlug && sort === "newest" && result.page > 1 ? "?page=" + result.page : "")}
        title={t("Wellness Article Library", "সুস্থতা বিষয়ক লেখার সংগ্রহ")}
      />
    </section>
  );
}
