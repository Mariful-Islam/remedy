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
export async function saveKeyword(
  id: string | null,
  _state: ActionState,
  form: FormData,
): Promise<ActionState> {
  await requireAdmin();
  try {
    const name = readText(form, "name");
    const data = z
      .object({
        name: z.string().min(2, "Enter a keyword name.").max(80),
        slug: slugSchema,
      })
      .parse({ name, slug: normalizedSlug(form, name) });
    if (id) await prisma.keyword.update({ where: { id }, data });
    else await prisma.keyword.create({ data });
  } catch (error) {
    return { error: errorMessage(error) };
  }
  revalidateTag(publicContentTag);
  redirect("/admin/keywords?saved=1");
}
export async function deleteKeyword(
  id: string,
  _state: ActionState,
): Promise<ActionState> {
  await requireAdmin();
  try {
    await prisma.keyword.delete({ where: { id } });
  } catch (error) {
    return { error: errorMessage(error) };
  }
  revalidateTag(publicContentTag);
  redirect("/admin/keywords?deleted=1");
}
