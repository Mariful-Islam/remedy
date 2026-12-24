import { z } from "zod";

export const programKinds = {
  weightLoss: ["Weight loss", "ওজন কমানো"],
  weightGain: ["Weight gain", "ওজন বাড়ানো"],
  beauty: ["Natural beauty", "প্রাকৃতিক সৌন্দর্যচর্চা"],
  hair: ["Hair care", "চুলের যত্ন"],
  skin: ["Skin care", "ত্বকের যত্ন"],
  other: ["General wellness", "সাধারণ সুস্থতা"],
} as const;

export const stepKinds = {
  food: ["Food", "খাবার"],
  exercise: ["Exercise", "ব্যায়াম"],
  habit: ["Habit", "অভ্যাস"],
  care: ["Care", "যত্ন"],
} as const;

export const stepSchema = z.object({
  id: z.string().uuid(),
  kind: z.enum(["food", "exercise", "habit", "care"]),
  title: z.string().trim().min(2).max(160),
  titleBn: z.string().trim().max(160),
  instructions: z.string().trim().min(2).max(2000),
  instructionsBn: z.string().trim().max(2000),
  timing: z.string().trim().max(160),
  timingBn: z.string().trim().max(160),
  amount: z.string().trim().max(160),
  amountBn: z.string().trim().max(160),
  frequency: z.string().trim().max(160),
  frequencyBn: z.string().trim().max(160),
});
export type ProgramStep = z.infer<typeof stepSchema>;
export const stepsSchema = z.array(stepSchema).max(60).refine(
  steps => new Set(steps.map(step => step.id)).size === steps.length,
  "Step IDs must be unique.",
);
export function readSteps(value: unknown): ProgramStep[] {
  const result = stepsSchema.safeParse(value);
  return result.success ? result.data : [];
}
export function localText(english: string, bengali: string, lang: string) {
  return lang === "bn" && bengali.trim() ? bengali : english;
}
