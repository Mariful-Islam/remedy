import { PublicPageGuide } from "@/components/public/public-page-guide";
import { SharePage } from "@/components/public/share-page";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Sprout } from "lucide-react";
import { prisma } from "@/lib/db";
import { localText, programKinds, readSteps } from "@/lib/programs";
import { preferences, translator } from "@/lib/preferences";

export const metadata: Metadata = {
  title: "Wellness Programs",
  description: "Browse NatureMedi wellness programs, preview their steps and track your progress with a participant account.",
  alternates: { canonical: "/programs" },
};

export default async function Programs() {
  const [programs, { lang }, t] = await Promise.all([
    prisma.program.findMany({ where: { published: true }, orderBy: { updatedAt: "desc" } }),
    preferences(), translator(),
  ]);
  return <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
    <h1 className="font-serif text-4xl font-bold text-forest sm:text-5xl">{t("Wellness programs", "সুস্থতার প্রোগ্রাম")}</h1>
    <p className="mt-3 text-muted">{t("Follow practical routines one step at a time and save your progress.", "একটি করে ধাপ অনুসরণ করুন এবং আপনার অগ্রগতি সংরক্ষণ করুন।")}</p>
    {programs.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {programs.map(program => {
        const kind = programKinds[program.kind as keyof typeof programKinds] ?? programKinds.other;
        return <Link href={"/programs/" + program.id} key={program.id} className="group flex flex-col gap-3 rounded-3xl border border-stone-200 bg-white p-6 transition hover:border-moss hover:shadow-lg">
          <div className="flex items-center justify-between"><span className="rounded-xl bg-sage p-2.5 text-forest"><Sprout size={21} /></span><ArrowUpRight size={19} className="text-moss transition-transform group-hover:translate-x-0.5" /></div>
          <p className="text-sm font-semibold text-moss">{t(kind[0], kind[1])}</p>
          <h2 className="text-xl font-bold text-forest">{localText(program.title, program.titleBn, lang)}</h2>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted">{localText(program.description, program.descriptionBn, lang)}</p>
          <p className="mt-auto pt-2 text-sm font-semibold text-forest">{t(`${readSteps(program.steps).length} steps`, `${readSteps(program.steps).length.toLocaleString("bn-BD")}টি ধাপ`)}</p>
        </Link>;
      })}
    </div> : <p className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 text-muted">{t("No programs have been published yet.", "এখনও কোনো প্রোগ্রাম প্রকাশিত হয়নি।")}</p>}
    <PublicPageGuide page="programs" />
    <SharePage path="/programs" title={t("Wellness Programs", "সুস্থতার প্রোগ্রাম")} />
  </section>;
}
