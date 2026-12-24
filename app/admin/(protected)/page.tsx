import { translator } from "@/lib/preferences";
import {
  FileText,
  CheckCircle2,
  FilePenLine,
  FolderTree,
  Tags,
  Plus,
} from "lucide-react";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";
import { primaryLink, panelClass } from "@/components/ui/styles";
import { formatDate } from "@/lib/site";
export default async function Dashboard() {
  const t = await translator();
  const [all, live, drafts, cats, keywords, recent] = await Promise.all([
    prisma.post.count(),
    prisma.post.count({ where: { status: "PUBLISHED" } }),
    prisma.post.count({ where: { status: "DRAFT" } }),
    prisma.category.count(),
    prisma.keyword.count(),
    prisma.post.findMany({
      orderBy: { updatedAt: "desc" },
      take: 8,
      include: { category: true },
    }),
  ]);
  return (
    <>
      <PageHeader
        title={t("Overview", "সারসংক্ষেপ")}
        description={t("Manage your wellness journal from one place.", "এক জায়গা থেকে আপনার সুস্থতার জার্নাল পরিচালনা করুন।")}
        action={
          <Link href="/admin/posts/new" className={primaryLink}>
            <Plus size={18} />
            {t("New article", "নতুন লেখা")}
          </Link>
        }
      />
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-5">
        {[
          { label: t("Total articles", "মোট লেখা"), value: all, Icon: FileText },
          { label: t("Published", "প্রকাশিত"), value: live, Icon: CheckCircle2 },
          { label: t("Drafts", "খসড়া"), value: drafts, Icon: FilePenLine },
          { label: t("Categories", "বিভাগ"), value: cats, Icon: FolderTree },
          { label: t("Keywords", "কীওয়ার্ড"), value: keywords, Icon: Tags },
        ].map(({ label, value, Icon }) => (
          <div key={label} className={panelClass}>
            <span className="flex size-10 items-center justify-center rounded-xl bg-sage text-moss">
              <Icon size={20} />
            </span>
            <p className="mt-4 text-3xl font-bold text-forest">{value}</p>
            <p className="mt-1 text-sm text-muted">{label}</p>
          </div>
        ))}
      </div>
      <div className={panelClass + " mt-6"}>
        <div className="mb-5 flex justify-between gap-3">
          <h2 className="text-lg font-semibold text-forest">
            {t("Recently updated", "সম্প্রতি হালনাগাদ")}
          </h2>
          <Link href="/admin/posts" className="text-sm font-semibold text-moss">
            {t("View articles", "লেখা দেখুন")}
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[530px] text-left text-sm">
            <thead className="border-b border-stone-200 text-muted">
              <tr>
                {[t("Article", "লেখা"), t("Category", "বিভাগ"), t("Status", "অবস্থা"), t("Updated", "হালনাগাদ")].map((t) => (
                  <th key={t} className="pb-3 font-medium">
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recent.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-stone-100 last:border-0"
                >
                  <td className="py-4 pr-3 font-semibold">
                    <Link href={"/admin/posts/" + p.id}>{p.title}</Link>
                  </td>
                  <td className="text-muted">{p.category.name}</td>
                  <td>
                    <span
                      className={
                        "rounded-full px-2.5 py-1 text-xs font-semibold " +
                        (p.status === "PUBLISHED"
                          ? "bg-sage text-forest"
                          : "bg-amber-50 text-amber-700")
                      }
                    >
                      {p.status === "PUBLISHED" ? t("Published", "প্রকাশিত") : t("Draft", "খসড়া")}
                    </span>
                  </td>
                  <td className="whitespace-nowrap text-muted">
                    {formatDate(p.updatedAt)}
                  </td>
                </tr>
              ))}
              {!recent.length && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-muted">
                    {t("No articles yet.", "এখনও কোনো লেখা নেই।")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
