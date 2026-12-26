import { PublicPageGuide } from "@/components/public/public-page-guide";
import { SharePage } from "@/components/public/share-page";
import { CategoryBranch } from "@/components/public/header-menu";
import { preferences, translator } from "@/lib/preferences";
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
    title: category.name + " Articles",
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
  const [{ lang }, t] = await Promise.all([preferences(), translator()]);
  const displayName = (entry: (typeof categories)[number]) => lang === "bn" && entry.nameBn ? entry.nameBn : entry.name;
  function branch(entry: (typeof categories)[number]) {
    const descendants = categories.filter(c => c.parentId === entry.id);
    return <CategoryBranch key={entry.id} href={"/category/" + pathPart(entry.slug)} name={displayName(entry)} expandLabel={t("Expand subcategories", "উপবিভাগ দেখুন")}>{descendants.length ? descendants.map(branch) : null}</CategoryBranch>;
  }
  const parents = categoryPath(category.id, categories).slice(0, -1);
  const children = categories.filter((c) => c.parentId === category.id);
  const result = await listPosts(
    { categoryId: { in: descendantIds(category.id, categories) } },
    readPage(page),
  );
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <nav
        className="mb-4 flex flex-wrap gap-2 text-sm text-muted"
        aria-label={t("Breadcrumb", "পৃষ্ঠার অবস্থান")}
      >
        <Link href="/">{t("Home", "প্রচ্ছদ")}</Link>
        {parents.map((c) => (
          <span key={c.id}>
            {" "}
            / <Link href={"/category/" + pathPart(c.slug)}>{displayName(c)}</Link>
          </span>
        ))}
      </nav>
      <h1 className="font-serif text-4xl font-bold text-forest sm:text-5xl">
        {displayName(category)}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        {lang === "bn" && category.descriptionBn ? category.descriptionBn : category.description}
      </p>
      {!!children.length && (
        <section className="mt-6 max-w-2xl rounded-2xl border border-stone-200 bg-white p-3" aria-label={t("Category hierarchy", "বিভাগের স্তর")}>
          <p className="border-b border-stone-200 px-3 py-2 text-sm font-bold text-forest">{displayName(category)}</p>
          <div className="ml-3 border-l border-stone-200 pl-2">{children.map(branch)}</div>
        </section>
      )}
      <div className="mt-10">
        <ArticleGrid posts={result.posts} />
        <Pagination
          page={result.page}
          pages={result.pages}
          base={"/category/" + pathPart(slug)}
        />
      </div>
      <PublicPageGuide page="category" subject={displayName(category)} />
      <SharePage path={"/category/" + pathPart(slug) + (result.page > 1 ? "?page=" + result.page : "")} title={displayName(category)} />
    </section>
  );
}
