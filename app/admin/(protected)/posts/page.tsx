import Link from "next/link";
import { Plus, Search, Pencil, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/db";
import { Prisma } from "@prisma/client";
import { PageHeader } from "@/components/admin/page-header";
import { panelClass, primaryLink } from "@/components/ui/styles";
import { Input, Select } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { formatDate, pathPart } from "@/lib/site";
import { readPage } from "@/lib/content";
export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string }>;
}) {
  const p = await searchParams;
  const q = (p.q || "").trim().slice(0, 120);
  const status =
    p.status === "DRAFT" || p.status === "PUBLISHED" ? p.status : undefined;
  const where: Prisma.PostWhereInput = {
    status,
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { slug: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };
  const count = await prisma.post.count({ where });
  const pages = Math.max(1, Math.ceil(count / 20));
  const page = Math.min(readPage(p.page), pages);
  const posts = await prisma.post.findMany({
    where,
    orderBy: { updatedAt: "desc" },
    include: { category: true },
    take: 20,
    skip: (page - 1) * 20,
  });
  const pageHref = (page: number) =>
    "/admin/posts?" +
    new URLSearchParams({ q, status: status || "", page: String(page) });
  return (
    <>
      <PageHeader
        title="Articles"
        description="Create, edit and publish your journal articles."
        action={
          <Link href="/admin/posts/new" className={primaryLink}>
            <Plus size={18} />
            New article
          </Link>
        }
      />
      <div className={panelClass}>
        <form className="mb-5 flex flex-wrap gap-2" action="/admin/posts">
          <Input
            name="q"
            defaultValue={q}
            placeholder="Search by article title"
            aria-label="Search articles"
            className="sm:max-w-xs"
          />
          <Select
            name="status"
            defaultValue={status || ""}
            aria-label="Filter by status"
          >
            <option value="">All statuses</option>
            <option value="PUBLISHED">Published</option>
            <option value="DRAFT">Draft</option>
          </Select>
          <Button variant="secondary">
            <Search size={17} />
            Filter
          </Button>
        </form>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-stone-200 text-muted">
              <tr>
                {["Article", "Category", "Status", "Updated", "Actions"].map(
                  (t) => (
                    <th key={t} className="px-2 pb-3 font-medium">
                      {t}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-stone-100 last:border-0"
                >
                  <td className="max-w-80 px-2 py-4">
                    <Link
                      className="font-semibold text-forest hover:underline"
                      href={"/admin/posts/" + p.id}
                    >
                      {p.title}
                    </Link>
                    <p className="truncate text-xs text-muted">/{p.slug}</p>
                  </td>
                  <td className="px-2 text-muted">{p.category.name}</td>
                  <td className="px-2">
                    <span
                      className={
                        "whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold " +
                        (p.status === "PUBLISHED"
                          ? "bg-sage text-forest"
                          : "bg-amber-50 text-amber-700")
                      }
                    >
                      {p.status === "PUBLISHED" ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-2 text-muted">
                    {formatDate(p.updatedAt)}
                  </td>
                  <td className="px-2">
                    <div className="flex gap-2">
                      <Link
                        aria-label={"Edit " + p.title}
                        href={"/admin/posts/" + p.id}
                        className="rounded-lg border border-stone-200 p-2"
                      >
                        <Pencil size={17} />
                      </Link>
                      {p.status === "PUBLISHED" && (
                        <Link
                          aria-label={"View " + p.title}
                          target="_blank"
                          href={"/articles/" + pathPart(p.slug)}
                          className="rounded-lg border border-stone-200 p-2"
                        >
                          <ExternalLink size={17} />
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!posts.length && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-muted">
                    No articles found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
          <span>
            {count} total · Page {page} of {pages}
          </span>
          <div className="flex gap-2">
            {page > 1 && (
              <Link
                className="rounded-lg border border-stone-200 p-2"
                href={pageHref(page - 1)}
              >
                Previous
              </Link>
            )}
            {page < pages && (
              <Link
                className="rounded-lg border border-stone-200 p-2"
                href={pageHref(page + 1)}
              >
                Next
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
