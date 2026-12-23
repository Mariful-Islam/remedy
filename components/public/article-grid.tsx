import type { ArticleCardPost } from "@/lib/content";
import { ArticleCard } from "./article-card";
import { BookOpen } from "lucide-react";
import Link from "next/link";
export function ArticleGrid({ posts }: { posts: ArticleCardPost[] }) {
  if (!posts.length)
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 py-16 text-center">
        <BookOpen className="mx-auto mb-3 size-8 text-moss" />
        <h2 className="font-serif text-xl font-bold text-forest">
          No articles found
        </h2>
        <p className="mt-2 text-muted">Try another topic or search term.</p>
      </div>
    );
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <ArticleCard key={post.id} post={post} />
      ))}
    </div>
  );
}
export function Pagination({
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
      aria-label="Pagination"
      className="mt-10 flex items-center justify-center gap-4 text-sm"
    >
      {page > 1 ? (
        <Link
          href={href(page - 1)}
          className="rounded-xl border border-stone-300 bg-white px-4 py-2.5"
        >
          Previous
        </Link>
      ) : (
        <span className="px-4 py-2.5 text-stone-400">Previous</span>
      )}
      <span className="text-muted">
        Page {page} of {pages}
      </span>
      {page < pages ? (
        <Link
          href={href(page + 1)}
          className="rounded-xl border border-stone-300 bg-white px-4 py-2.5"
        >
          Next
        </Link>
      ) : (
        <span className="px-4 py-2.5 text-stone-400">Next</span>
      )}
    </nav>
  );
}
