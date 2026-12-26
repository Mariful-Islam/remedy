import { PublicPageGuide } from "@/components/public/public-page-guide";
import { SharePage } from "@/components/public/share-page";
import Link from "next/link";
import type { Metadata } from "next";
import { cache } from "react";
import { pathPart } from "@/lib/site";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { getMember } from "@/lib/members";
import { localText, readSteps, stepKinds } from "@/lib/programs";
import { preferences, translator } from "@/lib/preferences";
import { ActionForm } from "@/components/ui/action-form";
import { completeStep } from "./actions";

type Props = { params: Promise<{ id: string }> };

const getProgram = cache((id: string) => prisma.program.findUnique({ where: { id, published: true } }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const program = await getProgram((await params).id);
  if (!program) return { title: "Program not found", robots: { index: false } };
  return {
    title: program.title,
    description: program.description.trim().replace(/\s+/g, " ").slice(0, 160) || "Preview the steps in this NatureMedi wellness program.",
    alternates: { canonical: "/programs/" + pathPart(program.id) },
  };
}

export default async function ProgramDetail({ params }: Props) {
  const { id } = await params;
  const [program, member, { lang }, t] = await Promise.all([
    getProgram(id), getMember(), preferences(), translator(),
  ]);
  if (!program) notFound();
  const steps = readSteps(program.steps);
  const participant = member?.role === "PARTICIPANT";
  const completions = participant ? await prisma.stepCompletion.findMany({ where: { memberId: member.id, programId: id }, select: { stepId: true } }) : [];
  const completed = new Set(completions.map(item => item.stepId));
  const count = steps.filter(step => completed.has(step.id)).length;
  const next = steps.find(step => !completed.has(step.id));
  const display = (english: string, bengali: string) => localText(english, bengali, lang);
  const number = (value: number) => value.toLocaleString(lang === "bn" ? "bn-BD" : "en");
  return <section className="mx-auto max-w-4xl space-y-6 px-5 py-12">
    <Link className="text-sm font-semibold text-moss underline" href="/programs">{t("All programs", "সব প্রোগ্রাম")}</Link>
    <div className="space-y-3">
      <h1 className="font-serif text-4xl font-bold text-forest sm:text-5xl">{display(program.title, program.titleBn)}</h1>
      <p className="whitespace-pre-line leading-relaxed text-muted">{display(program.description, program.descriptionBn)}</p>
    </div>
    {participant ? <div className="rounded-2xl border border-stone-200 bg-white p-5">
      <label className="font-semibold text-forest" htmlFor="program-progress">{t(`${number(count)} of ${number(steps.length)} steps completed`, `${number(steps.length)}টি ধাপের মধ্যে ${number(count)}টি সম্পন্ন`)}</label>
      <progress id="program-progress" className="mt-2 block w-full accent-moss" value={count} max={steps.length || 1} />
    </div> : <div className="rounded-2xl bg-sage p-5 text-sm">
      {member ? t("A participant account is required to save progress.", "অগ্রগতি সংরক্ষণের জন্য অংশগ্রহণকারী অ্যাকাউন্ট প্রয়োজন।") :
        <Link className="font-bold text-forest underline" href="/account">{t("Sign in or join as a participant to save progress", "অগ্রগতি সংরক্ষণ করতে প্রবেশ করুন বা অংশগ্রহণকারী হিসেবে যোগ দিন")}</Link>}
    </div>}
    <h2 className="font-serif text-2xl font-bold text-forest">{t("Program steps", "প্রোগ্রামের ধাপ")}</h2>
    <ol className="grid gap-3">
      {steps.map((step, index) => {
        const done = completed.has(step.id);
        const active = participant && next?.id === step.id;
        const details = [
          [t("When", "কখন"), display(step.timing, step.timingBn)],
          [t("Quantity or repetitions", "পরিমাণ বা পুনরাবৃত্তি"), display(step.amount, step.amountBn)],
          [t("How often", "কতবার"), display(step.frequency, step.frequencyBn)],
        ].filter(([, value]) => value);
        return <li key={step.id} className={`overflow-hidden rounded-2xl border bg-white ${active ? "border-moss" : "border-stone-200"}`}>
          <details className="group" open={active || (!participant && index === 0)}>
            <summary className="flex cursor-pointer list-none items-center gap-3 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sage text-sm font-bold text-forest" aria-label={done ? t("Completed", "সম্পন্ন") : undefined}>{done ? <Check size={18} /> : number(index + 1)}</span>
              <span className="min-w-0 flex-1"><span className="block text-xs font-semibold text-moss">{t(stepKinds[step.kind][0], stepKinds[step.kind][1])}</span><span className="block font-bold text-forest">{display(step.title, step.titleBn)}</span></span>
              <ChevronRight size={18} className="shrink-0 transition-transform group-open:rotate-90" aria-hidden />
            </summary>
            <div className="popover-enter grid gap-4 border-t border-stone-200 p-4 sm:p-5">
              <p className="whitespace-pre-line leading-relaxed">{display(step.instructions, step.instructionsBn)}</p>
              {!!details.length && <dl className="grid gap-3 sm:grid-cols-3">{details.map(([label, value]) => <div key={label} className="rounded-xl bg-cream p-3">
                <dt className="text-xs font-semibold text-muted">{label}</dt><dd className="mt-1 text-sm font-semibold text-forest">{value}</dd>
              </div>)}</dl>}
              {active && <ActionForm action={completeStep.bind(null, id, step.id)} submit={t("Mark step complete", "ধাপটি সম্পন্ন হিসেবে চিহ্নিত করুন")} className="grid justify-items-start gap-2" />}
            </div>
          </details>
        </li>;
      })}
    </ol>
    <PublicPageGuide page="program" subject={display(program.title, program.titleBn)} />
    <SharePage path={"/programs/" + pathPart(program.id)} title={display(program.title, program.titleBn)} />
  </section>;
}
