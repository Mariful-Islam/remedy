import { translator } from "@/lib/preferences";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { primaryLink } from "@/components/ui/styles";

export default async function AdminPrograms() {
  await requireAdmin();
  const t = await translator();
  const programs = await prisma.program.findMany({ orderBy: { updatedAt: "desc" }, select: { id: true, title: true, published: true } });
  return <section className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <h1 className="font-serif text-4xl font-bold text-forest">{t("Programs", "প্রোগ্রাম")}</h1>
      <Link className={primaryLink} href="/admin/programs/new">{t("New program", "নতুন প্রোগ্রাম")}</Link>
    </div>
    <div className="divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
      {programs.length ? programs.map(program => <Link key={program.id} href={"/admin/programs/" + program.id} className="flex items-center justify-between gap-4 p-5 hover:bg-sage">
        <span className="font-semibold text-forest">{program.title}</span><span className="text-sm text-muted">{program.published ? t("Published", "প্রকাশিত") : t("Draft", "খসড়া")}</span>
      </Link>) : <p className="p-5 text-muted">{t("No programs yet.", "এখনও কোনো প্রোগ্রাম নেই।")}</p>}
    </div>
  </section>;
}
