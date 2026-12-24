import { translator } from "@/lib/preferences";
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
  searchParams: Promise<{ q?: string; status?: string; page?: string; source?: string }>;
}) {
  const [p, t] = await Promise.all([searchParams, translator()]);
  const q = (p.q || "").trim().slice(0, 120);
  const status =
    p.status === "DRAFT" || p.status === "PUBLISHED" ? p.status : undefined;
  const authorSubmissions = p.source === "author";
  const where: Prisma.PostWhereInput = {
    status,
    ...(authorSubmissions ? { memberId: { not: null } } : {}),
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
    new URLSearchParams({ q, status: status || "", source: authorSubmissions ? "author" : "", page: String(page) });
  return (
    <>
      <PageHeader
        title={t("Articles", "লেখা")}
        description={t("Create, edit and publish your journal articles.", "জার্নালের লেখা তৈরি, সম্পাদনা ও প্রকাশ করুন।")}
        action={
          <Link href="/admin/posts/new" className={primaryLink}>
            <Plus size={18} />
            {t("New article", "নতুন লেখা")}
          </Link>
        }
      />
      <div className={panelClass}>
        <form className="mb-5 flex flex-wrap gap-2" action="/admin/posts">
          <Input
            name="q"
            defaultValue={q}
            placeholder={t("Search by article title", "শিরোনাম দিয়ে লেখা খুঁজুন")}
            aria-label={t("Search articles", "লেখা খুঁজুন")}
            className="sm:max-w-xs"
          />
          <Select
            name="status"
            defaultValue={status || ""}
            aria-label={t("Filter by status", "অবস্থা অনুযায়ী বাছাই করুন")}
          >
            <option value="">{t("All statuses", "সব অবস্থা")}</option>
            <option value="PUBLISHED">{t("Published", "প্রকাশিত")}</option>
            <option value="DRAFT">{t("Draft", "খসড়া")}</option>
          </Select>
          <Select name="source" defaultValue={authorSubmissions ? "author" : ""} aria-label={t("Filter by source", "উৎস অনুযায়ী বাছাই করুন")}>
            <option value="">{t("All sources", "সব উৎস")}</option>
            <option value="author">{t("Author submissions", "লেখকের জমা দেওয়া লেখা")}</option>
          </Select>
          <Button variant="secondary">
            <Search size={17} />
            {t("Filter", "বাছাই করুন")}
          </Button>
        </form>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-stone-200 text-muted">
              <tr>
                {[t("Article", "লেখা"), t("Category", "বিভাগ"), t("Status", "অবস্থা"), t("Updated", "হালনাগাদ"), t("Actions", "কার্যক্রম")].map(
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
                      {p.status === "PUBLISHED" ? t("Published", "প্রকাশিত") : p.memberId ? t("Awaiting review", "পর্যালোচনার অপেক্ষায়") : t("Draft", "খসড়া")}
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
                    {t("No articles found.", "কোনো লেখা পাওয়া যায়নি।")}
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
                {t("Previous", "আগের পৃষ্ঠা")}
              </Link>
            )}
            {page < pages && (
              <Link
                className="rounded-lg border border-stone-200 p-2"
                href={pageHref(page + 1)}
              >
                {t("Next", "পরের পৃষ্ঠা")}
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
