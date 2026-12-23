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
        title="Overview"
        description="Manage your wellness journal from one place."
        action={
          <Link href="/admin/posts/new" className={primaryLink}>
            <Plus size={18} />
            New article
          </Link>
        }
      />
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-5">
        {[
          { label: "Total articles", value: all, Icon: FileText },
          { label: "Published", value: live, Icon: CheckCircle2 },
          { label: "Drafts", value: drafts, Icon: FilePenLine },
          { label: "Categories", value: cats, Icon: FolderTree },
          { label: "Keywords", value: keywords, Icon: Tags },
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
            Recently updated
          </h2>
          <Link href="/admin/posts" className="text-sm font-semibold text-moss">
            View articles
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[530px] text-left text-sm">
            <thead className="border-b border-stone-200 text-muted">
              <tr>
                {["Article", "Category", "Status", "Updated"].map((t) => (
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
                      {p.status === "PUBLISHED" ? "Published" : "Draft"}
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
                    No articles yet.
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
