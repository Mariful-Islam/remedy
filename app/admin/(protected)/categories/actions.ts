"use server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import {
  errorMessage,
  normalizedSlug,
  readText,
  slugSchema,
} from "@/lib/admin-validation";
import type { ActionState } from "@/lib/action-state";
import { redirect } from "next/navigation";
import { revalidateTag } from "next/cache";
import { publicContentTag } from "@/lib/content";
import { Prisma } from "@prisma/client";
const schema = z.object({
  name: z.string().min(2, "Enter a category name.").max(100),
  nameBn: z.string().max(100),
  descriptionBn: z.string().max(500),
  slug: slugSchema,
  description: z.string().max(500),
  parentId: z.string().nullable(),
});
export async function saveCategory(
  id: string | null,
  _state: ActionState,
  form: FormData,
): Promise<ActionState> {
  await requireAdmin();
  try {
    const name = readText(form, "name");
    const data = schema.parse({
      name,
      nameBn: readText(form, "nameBn"),
      descriptionBn: readText(form, "descriptionBn"),
      slug: normalizedSlug(form, name),
      description: readText(form, "description"),
      parentId: readText(form, "parentId") || null,
    });
    await prisma.$transaction(
      async (tx) => {
        const categories = await tx.category.findMany({
          select: { id: true, parentId: true },
        });
        if (id && !categories.some((c) => c.id === id))
          throw new Error("Validation: Category not found.");
        if (data.parentId && !categories.some((c) => c.id === data.parentId))
          throw new Error("Validation: Parent category does not exist.");
        const nodes = new Map(categories.map((c) => [c.id, c.parentId]));
        const key = id || "__new__";
        nodes.set(key, data.parentId);
        // Verify every node against the proposed tree, including all moved descendants.
        for (const node of nodes.keys()) {
          const seen = new Set<string>();
          let current: string | null = node;
          let depth = 0;
          while (current !== null) {
            if (seen.has(current))
              throw new Error(
                "Validation: A category cannot be its own ancestor.",
              );
            seen.add(current);
            if (++depth > 3)
              throw new Error(
                "Validation: Only three hierarchy levels are permitted.",
              );
            current = nodes.get(current) ?? null;
          }
        }
        if (id) await tx.category.update({ where: { id }, data });
        else await tx.category.create({ data });
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    );
  } catch (error) {
    return { error: errorMessage(error) };
  }
  revalidateTag(publicContentTag);
  redirect("/admin/categories?saved=1");
}
export async function deleteCategory(
  id: string,
  _state: ActionState,
): Promise<ActionState> {
  await requireAdmin();
  try {
    await prisma.category.delete({ where: { id } });
  } catch (error) {
    return { error: errorMessage(error) };
  }
  revalidateTag(publicContentTag);
  redirect("/admin/categories?deleted=1");
}
