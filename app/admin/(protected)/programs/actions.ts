"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { readSteps, stepsSchema } from "@/lib/programs";
import type { ActionState } from "@/lib/action-state";

export async function saveProgram(id: string | null, _state: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  let steps: unknown;
  try {
    steps = JSON.parse(String(form.get("steps") ?? ""));
  } catch {
    return { error: "The step data could not be read." };
  }
  const result = z.object({
    title: z.string().trim().min(3).max(160),
    titleBn: z.string().trim().max(160),
    description: z.string().trim().min(3).max(2000),
    descriptionBn: z.string().trim().max(2000),
    kind: z.enum(["weightLoss", "weightGain", "beauty", "hair", "skin", "other"]),
    published: z.boolean(),
    steps: stepsSchema,
    version: z.string(),
  }).safeParse({ ...Object.fromEntries(form), published: form.get("published") === "on", steps });
  if (!result.success) return { error: "Check the program title, description, and required fields on each step." };
  const { version, ...data } = result.data;
  if (data.published && !data.steps.length) return { error: "Add a step before publishing." };

  if (id) {
    const programId = id;
    const updated = await prisma.$transaction(async tx => {
      const current = await tx.program.findUnique({ where: { id: programId } });
      if (!current || current.updatedAt.toISOString() !== version) return false;
      const retained = new Set(data.steps.map(step => step.id));
      const removed = readSteps(current.steps).filter(step => !retained.has(step.id)).map(step => step.id);
      const saved = await tx.program.updateMany({ where: { id: programId, updatedAt: current.updatedAt }, data });
      if (!saved.count) return false;
      await tx.stepCompletion.deleteMany({ where: { programId, stepId: { in: removed } } });
      return true;
    });
    if (!updated) return { error: "This program changed in another session. Refresh before editing it again." };
  } else {
    id = (await prisma.program.create({ data })).id;
  }
  revalidatePath("/programs");
  revalidatePath("/programs/" + id);
  revalidatePath("/admin/programs");
  redirect("/admin/programs/" + id + "?saved=1");
}
