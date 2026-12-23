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
    title: q ? "Search results" : "Article library",
    description: "Browse articles from the Root & Remedy wellness journal.",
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
  const { q, categorySlug, sort, page } = await readFilters(searchParams);
  const categories = await getCategories();
  const selectedCategory = categories.find((category) => category.slug === categorySlug);
  const where = {
    ...(q ? { OR: [
      { title: { contains: q, mode: "insensitive" as const } },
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
        <h1 className="font-serif text-4xl font-bold text-forest sm:text-5xl">
          Article library
        </h1>
        <p className="my-4 text-muted">
          Discover our latest articles and explore topics that matter to you.
        </p>
        <form action="/search" className="flex flex-wrap gap-2">
          <select name="category" defaultValue={categorySlug} aria-label="Filter by topic" className="max-w-40 rounded-xl border border-stone-200 bg-white px-3 text-sm text-forest">
            <option value="">All topics</option>
            {categories.map((category) => <option key={category.id} value={category.slug}>{category.name}</option>)}
          </select>
          <select name="sort" defaultValue={sort} aria-label="Sort articles" className="rounded-xl border border-stone-200 bg-white px-3 text-sm text-forest">
            <option value="newest">Newest</option><option value="oldest">Oldest</option><option value="title">Title A–Z</option>
          </select>
          <Input
            name="q"
            defaultValue={q}
            placeholder="Search topics, articles or keywords"
            aria-label="Search articles"
          />
          <Button>
            <Search size={17} />
            Search
          </Button>
        </form>
      </div>
      <p className="mb-5 text-sm text-muted">
        {result.count} {result.count === 1 ? "article" : "articles"}{" "}
        {q && <> matching “{q}”</>}
      </p>
      <ArticleGrid posts={result.posts} />
      <Pagination
        page={result.page}
        pages={result.pages}
        query={q}
        filters={{ category: categorySlug, sort: sort === "newest" ? undefined : sort }}
        base="/search"
      />
    </section>
  );
}
