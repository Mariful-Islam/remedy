"use server";

import { revalidatePath } from "next/cache";
import { requireMember } from "@/lib/members";
import { prisma } from "@/lib/db";
import { readSteps } from "@/lib/programs";
import { translator } from "@/lib/preferences";
import type { ActionState } from "@/lib/action-state";

export async function completeStep(programId: string, stepId: string, _state: ActionState): Promise<ActionState> {
  const [member, t] = await Promise.all([requireMember(), translator()]);
  if (member.role !== "PARTICIPANT") return { error: t("A participant account is required.", "অংশগ্রহণকারী অ্যাকাউন্ট প্রয়োজন।") };
  const saved = await prisma.$transaction(async tx => {
    // Serialize progress with edits to the same program.
    await tx.$queryRaw`SELECT id FROM "Program" WHERE id = ${programId} FOR UPDATE`;
    const program = await tx.program.findUnique({ where: { id: programId, published: true } });
    if (!program) return false;
    const steps = readSteps(program.steps);
    if (!steps.some(step => step.id === stepId)) return false;
    const completions = await tx.stepCompletion.findMany({ where: { programId, memberId: member.id }, select: { stepId: true } });
    const completed = new Set(completions.map(item => item.stepId));
    if (completed.has(stepId)) return true;
    if (steps.find(step => !completed.has(step.id))?.id !== stepId) return false;
    await tx.stepCompletion.create({ data: { memberId: member.id, programId, stepId } });
    return true;
  });
  if (!saved) return { error: t("This step is unavailable. Refresh to see your next step.", "এই ধাপটি এখন উপলভ্য নয়। পরের ধাপ দেখতে পৃষ্ঠা রিফ্রেশ করুন।") };
  revalidatePath("/programs/" + programId);
  return {};
}
