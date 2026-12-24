"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { ActionForm } from "@/components/ui/action-form";
import { FormField, inputStyle } from "@/components/ui/form-field";
import { programKinds, stepKinds, type ProgramStep } from "@/lib/programs";
import { saveProgram } from "@/app/admin/(protected)/programs/actions";

type Program = {
  id: string; title: string; titleBn: string; description: string; descriptionBn: string;
  kind: string; published: boolean; version: string; steps: ProgramStep[];
};

const fields = [
  ["title", "Step title", "ধাপের শিরোনাম", 160, true],
  ["instructions", "How to do it", "কীভাবে করবেন", 2000, true],
  ["timing", "When", "কখন", 160, false],
  ["amount", "Quantity, duration, or repetitions", "পরিমাণ, সময়কাল বা পুনরাবৃত্তি", 160, false],
  ["frequency", "How often", "কতবার", 160, false],
] as const;

export function ProgramForm({ program, lang }: { program?: Program; lang: string }) {
  const t = (en: string, bn: string) => lang === "bn" ? bn : en;
  const [steps, setSteps] = useState(program?.steps ?? []);
  const [confirmRemove, setConfirmRemove] = useState<string | null>(null);
  function append() {
    setSteps(current => [...current, {
      id: crypto.randomUUID(), kind: "habit", title: "", titleBn: "", instructions: "",
      instructionsBn: "", timing: "", timingBn: "", amount: "", amountBn: "", frequency: "", frequencyBn: "",
    }]);
  }
  function update(id: string, changes: Partial<ProgramStep>) {
    setSteps(current => current.map(step => step.id === id ? { ...step, ...changes } : step));
  }
  function move(index: number, offset: number) {
    setSteps(current => {
      const next = [...current];
      [next[index], next[index + offset]] = [next[index + offset], next[index]];
      return next;
    });
  }
  return <ActionForm action={saveProgram.bind(null, program?.id ?? null)} submit={t("Save program", "প্রোগ্রাম সংরক্ষণ করুন")} className="grid gap-5">
    <input type="hidden" name="steps" value={JSON.stringify(steps)} />
    <input type="hidden" name="version" value={program?.version ?? ""} />
    <div className="grid gap-4 rounded-3xl border border-stone-200 bg-white p-6 md:grid-cols-2">
      <FormField label={t("Program title", "প্রোগ্রামের শিরোনাম")}><input name="title" className={inputStyle} defaultValue={program?.title} required maxLength={160} /></FormField>
      <FormField label={t("Program title · বাংলা", "প্রোগ্রামের শিরোনাম · বাংলা")}><input name="titleBn" className={inputStyle} defaultValue={program?.titleBn} maxLength={160} /></FormField>
      <FormField label={t("Description", "বিবরণ")}><textarea name="description" className={inputStyle} defaultValue={program?.description} required maxLength={2000} rows={4} /></FormField>
      <FormField label={t("Description · বাংলা", "বিবরণ · বাংলা")}><textarea name="descriptionBn" className={inputStyle} defaultValue={program?.descriptionBn} maxLength={2000} rows={4} /></FormField>
      <FormField label={t("Program type", "প্রোগ্রামের ধরন")}><select name="kind" className={inputStyle} defaultValue={program?.kind ?? "other"}>{Object.entries(programKinds).map(([key, [label, bn]]) => <option key={key} value={key}>{t(label, bn)}</option>)}</select></FormField>
      <label className="flex items-center gap-2 text-sm font-semibold"><input name="published" type="checkbox" defaultChecked={program?.published} /> {t("Publish to the website", "ওয়েবসাইটে প্রকাশ করুন")}</label>
    </div>
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-xl font-bold text-forest">{t("Program steps", "প্রোগ্রামের ধাপ")}</h2>
      <button type="button" disabled={steps.length >= 60} className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-semibold disabled:opacity-50" onClick={append}><Plus size={16} /> {t("Add step", "ধাপ যোগ করুন")}</button>
    </div>
    {steps.map((step, index) => <fieldset key={step.id} className="popover-enter min-w-0 rounded-3xl border border-stone-200 bg-white p-5">
      <legend className="px-2 text-sm font-bold text-forest">{t("Step", "ধাপ")} {(index + 1).toLocaleString(lang)}</legend>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <FormField label={t("Activity type", "কাজের ধরন")}><select className={inputStyle} value={step.kind} onChange={event => update(step.id, { kind: event.target.value as ProgramStep["kind"] })}>
          {Object.entries(stepKinds).map(([key, [label, bn]]) => <option key={key} value={key}>{t(label, bn)}</option>)}
        </select></FormField>
        <div className="flex gap-2">
          <button type="button" title={t("Move up", "উপরে সরান")} aria-label={`Move step ${index + 1} up`} className="rounded-lg border border-stone-200 p-2 disabled:opacity-40" disabled={index === 0} onClick={() => move(index, -1)}><ArrowUp size={17} /></button>
          <button type="button" title={t("Move down", "নিচে সরান")} aria-label={`Move step ${index + 1} down`} className="rounded-lg border border-stone-200 p-2 disabled:opacity-40" disabled={index === steps.length - 1} onClick={() => move(index, 1)}><ArrowDown size={17} /></button>
          <button type="button" title={t("Remove step", "ধাপ সরান")} aria-label={`Remove step ${index + 1}`} className="rounded-lg border border-stone-200 p-2" onClick={() => setConfirmRemove(step.id)}><Trash2 size={17} /></button>
        </div>
      </div>
      {confirmRemove === step.id && <div role="group" aria-label="Confirm step removal" className="popover-enter mb-4 flex flex-wrap items-center gap-3 rounded-xl bg-sage p-3 text-sm">
        <p>{t("Remove this step? Completion records for it will be cleared on save.", "এই ধাপটি সরাবেন? সংরক্ষণ করলে এর অগ্রগতির রেকর্ড মুছে যাবে।")}</p>
        <button type="button" className="font-bold underline" onClick={() => { setSteps(current => current.filter(item => item.id !== step.id)); setConfirmRemove(null); }}>{t("Remove", "সরান")}</button>
        <button type="button" className="font-bold underline" onClick={() => setConfirmRemove(null)}>{t("Cancel", "বাতিল করুন")}</button>
      </div>}
      <div className="grid gap-3 md:grid-cols-2">
        {fields.flatMap(([field, label, bn, maxLength, required]) => ([field, `${field}Bn`] as const).map((key, language) => {
          const props = { className: inputStyle, maxLength, required: required && language === 0, value: step[key],
            onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(step.id, { [key]: event.target.value }) };
          return <FormField key={key} label={(language ? bn : label) + (language ? " · বাংলা" : " · EN")}>{field === "instructions" ? <textarea {...props} rows={3} /> : <input {...props} />}</FormField>;
        }))}
      </div>
    </fieldset>)}
  </ActionForm>;
}
