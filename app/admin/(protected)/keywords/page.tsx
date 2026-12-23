import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/admin/page-header";
import { KeywordForm } from "@/components/admin/keyword-form";
import { DeleteForm } from "@/components/admin/delete-form";
import { deleteKeyword } from "./actions";
import { panelClass } from "@/components/ui/styles";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Search, Tag } from "lucide-react";
import { readPage } from "@/lib/content";
import Link from "next/link";
export default async function KeywordsPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    page?: string;
    saved?: string;
    deleted?: string;
  }>;
}) {
  const params = await searchParams;
  const q = (params.q || "").trim().slice(0, 100);
  const where = q
    ? { name: { contains: q, mode: "insensitive" as const } }
    : {};
  const count = await prisma.keyword.count({ where });
  const pages = Math.max(1, Math.ceil(count / 30));
  const page = Math.min(readPage(params.page), pages);
  const keywords = await prisma.keyword.findMany({
    where,
    orderBy: { name: "asc" },
    include: { _count: { select: { posts: true } } },
    skip: (page - 1) * 30,
    take: 30,
  });
  const href = (n: number) =>
    "/admin/keywords?" + new URLSearchParams({ q, page: String(n) });
  return (
    <>
      <PageHeader
        title="Keywords"
        description="Manage reusable article tags and create new keywords."
      />
      {(params.saved || params.deleted) && (
        <p
          role="status"
          className="mb-5 rounded-xl border border-moss/25 bg-sage p-3 text-sm text-forest"
        >
          {params.deleted ? "Keyword deleted." : "Keyword saved."}
        </p>
      )}
      <div className="grid items-start gap-5 xl:grid-cols-[360px_minmax(0,1fr)]">
        <section className={panelClass}>
          <h2 className="mb-5 text-lg font-semibold text-forest">
            Add keyword
          </h2>
          <KeywordForm />
        </section>
        <section className={panelClass}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-forest">
              Keyword library
            </h2>
            <form action="/admin/keywords" className="flex gap-2">
              <Input
                name="q"
                defaultValue={q}
                placeholder="Search keywords"
                aria-label="Search keywords"
              />
              <Button variant="secondary">
                <Search size={16} />
              </Button>
            </form>
          </div>
          <div className="space-y-2">
            {keywords.map((k) => (
              <details
                key={k.id}
                className="rounded-xl border border-stone-200 bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center gap-3 p-3 hover:bg-cream [&::-webkit-details-marker]:hidden">
                  <Tag size={19} className="text-moss" />
                  <div className="flex-1">
                    <p className="font-semibold text-forest">{k.name}</p>
                    <p className="text-xs text-muted">
                      {k._count.posts} articles · {k.slug}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-moss">Edit</span>
                </summary>
                <div className="space-y-4 border-t border-stone-200 p-4">
                  <KeywordForm keyword={k} />
                  <DeleteForm
                    action={deleteKeyword.bind(null, k.id)}
                    message="Remove this keyword from all articles?"
                  />
                </div>
              </details>
            ))}
            {!keywords.length && (
              <p className="py-8 text-center text-muted">No keywords found.</p>
            )}
          </div>
          <div className="mt-5 flex items-center justify-between text-sm text-muted">
            <span>
              {count} keywords · Page {page} of {pages}
            </span>
            <div className="flex gap-2">
              {page > 1 && (
                <Link className="rounded-lg border p-2" href={href(page - 1)}>
                  Previous
                </Link>
              )}
              {page < pages && (
                <Link className="rounded-lg border p-2" href={href(page + 1)}>
                  Next
                </Link>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
