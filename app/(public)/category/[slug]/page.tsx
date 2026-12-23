import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  categoryPath,
  descendantIds,
  getCategories,
  listPosts,
  readPage,
} from "@/lib/content";
import { ArticleGrid, Pagination } from "@/components/public/article-grid";
import { pathPart } from "@/lib/site";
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
  const category = (await getCategories()).find((entry) => entry.slug === slug);
  if (!category) return { title: "Topic not found", robots: { index: false } };
  const canonical =
    "/category/" +
    pathPart(slug) +
    (readPage(page) > 1 ? "?page=" + readPage(page) : "");
  return {
    title: category.name,
    description:
      category.description || "Explore articles about " + category.name + ".",
    alternates: { canonical },
  };
}
export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { page } = await searchParams;
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();
  const parents = categoryPath(category.id, categories);
  const children = categories.filter((c) => c.parentId === category.id);
  const result = await listPosts(
    { categoryId: { in: descendantIds(category.id, categories) } },
    readPage(page),
  );
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <nav
        className="mb-4 flex flex-wrap gap-2 text-sm text-muted"
        aria-label="Breadcrumb"
      >
        <Link href="/">Home</Link>
        {parents.map((c) => (
          <span key={c.id}>
            {" "}
            / <Link href={"/category/" + pathPart(c.slug)}>{c.name}</Link>
          </span>
        ))}
      </nav>
      <h1 className="font-serif text-4xl font-bold text-forest sm:text-5xl">
        {category.name}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        {category.description}
      </p>
      {!!children.length && (
        <div className="mt-6 flex flex-wrap gap-2">
          {children.map((c) => (
            <Link
              key={c.id}
              href={"/category/" + pathPart(c.slug)}
              className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-forest hover:bg-sage"
            >
              {c.name}
            </Link>
          ))}
        </div>
      )}
      <div className="mt-10">
        <ArticleGrid posts={result.posts} />
        <Pagination
          page={result.page}
          pages={result.pages}
          base={"/category/" + pathPart(slug)}
        />
      </div>
    </section>
  );
}
