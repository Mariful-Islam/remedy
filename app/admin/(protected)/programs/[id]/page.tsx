import { preferences, translator } from "@/lib/preferences";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { readSteps } from "@/lib/programs";
import { ProgramForm } from "@/components/admin/program-form";

export default async function EditProgram({ params, searchParams }: {
  params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const [{ id }, query, { lang }, t] = await Promise.all([params, searchParams, preferences(), translator()]);
  const program = id === "new" ? undefined : await prisma.program.findUnique({ where: { id } });
  if (program === null) notFound();
  return <section className="space-y-5">
    <Link className="text-sm font-semibold text-moss underline" href="/admin/programs">{t("All programs", "সব প্রোগ্রাম")}</Link>
    <h1 className="font-serif text-4xl font-bold text-forest">{program ? t("Edit program", "প্রোগ্রাম সম্পাদনা করুন") : t("New program", "নতুন প্রোগ্রাম")}</h1>
    {query.saved === "1" && <p role="status" className="popover-enter rounded-xl bg-sage px-4 py-3 text-forest">{t("Program saved.", "প্রোগ্রাম সংরক্ষিত হয়েছে।")}</p>}
    <ProgramForm lang={lang} key={program?.updatedAt.toISOString() ?? "new"} program={program ? {
      ...program, version: program.updatedAt.toISOString(), steps: readSteps(program.steps),
    } : undefined} />
  </section>;
}
