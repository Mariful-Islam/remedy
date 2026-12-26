import { translator } from "@/lib/preferences";
import type { ArticleCardPost } from "@/lib/content";
import { ArticleCard } from "./article-card";
import { BookOpen } from "lucide-react";
import Link from "next/link";
export async function ArticleGrid({ posts, headingLevel = 2 }: { posts: ArticleCardPost[]; headingLevel?: 2 | 3 }) {
  const t = await translator();
  const Heading = headingLevel === 3 ? "h3" : "h2";
  if (!posts.length)
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 py-16 text-center">
        <BookOpen className="mx-auto mb-3 size-8 text-moss" />
        <Heading className="font-serif text-xl font-bold text-forest">{t('No articles found', 'কোনো লেখা পাওয়া যায়নি')}</Heading>
        <p className="mt-2 text-muted">{t('Try another topic or search term.', 'অন্য বিষয় বা শব্দ দিয়ে খুঁজুন।')}</p>
      </div>
    );
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <ArticleCard key={post.id} post={post} headingLevel={headingLevel} />
      ))}
    </div>
  );
}
export async function Pagination({
  page,
  pages,
  base,
  query,
  filters = {},
}: {
  page: number;
  pages: number;
  base: string;
  query?: string;
  filters?: Record<string, string | undefined>;
}) {
  if (pages <= 1) return null;
  const t = await translator();
  function href(n: number) {
    const params = new URLSearchParams();
    for (const [name, value] of Object.entries(filters)) {
      if (value) params.set(name, value);
    }
    if (query) params.set("q", query);
    if (n > 1) params.set("page", String(n));
    const suffix = params.toString();
    return suffix ? base + "?" + suffix : base;
  }
  return (
    <nav
      aria-label={t("Pagination", "পৃষ্ঠা নেভিগেশন")}
      className="mt-10 flex items-center justify-center gap-4 text-sm"
    >
      {page > 1 ? (
        <Link
          href={href(page - 1)}
          className="rounded-xl border border-stone-300 bg-white px-4 py-2.5"
        >
          {t("Previous", "আগের পৃষ্ঠা")}
        </Link>
      ) : (
        <span className="px-4 py-2.5 text-stone-400">{t("Previous", "আগের পৃষ্ঠা")}</span>
      )}
      <span className="text-muted">
        {t(`Page ${page} of ${pages}`, `${pages.toLocaleString("bn-BD")}টির মধ্যে পৃষ্ঠা ${page.toLocaleString("bn-BD")}`)}
      </span>
      {page < pages ? (
        <Link
          href={href(page + 1)}
          className="rounded-xl border border-stone-300 bg-white px-4 py-2.5"
        >
          {t("Next", "পরের পৃষ্ঠা")}
        </Link>
      ) : (
        <span className="px-4 py-2.5 text-stone-400">{t("Next", "পরের পৃষ্ঠা")}</span>
      )}
    </nav>
  );
}
