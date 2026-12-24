"use server";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { sanitizeArticle } from "@/lib/sanitize";
import { slugify, safeUrl } from "@/lib/site";
import {
  errorMessage,
  normalizedSlug,
  readText,
  slugSchema,
  urlField,
} from "@/lib/admin-validation";
import type { ActionState } from "@/lib/action-state";
import { redirect } from "next/navigation";
import { revalidateTag } from "next/cache";
import { publicContentTag } from "@/lib/content";
const postSchema = z.object({
  title: z.string().min(3, "Enter an article title.").max(180),
  titleBn: z.string().max(180),
  excerptBn: z.string().max(500),
  bodyBn: z.string().max(80000),
  slug: slugSchema,
  excerpt: z.string().min(10, "Enter a short excerpt.").max(500),
  categoryId: z.string().min(1, "Select a category."),
  metaTitle: z.string().min(3, "Enter a meta title.").max(120),
  metaDescription: z.string().min(10, "Enter a meta description.").max(320),
  coverImage: urlField,
  coverAlt: z.string().max(250),
  authorName: z.string().min(2, "Enter the real author name.").max(120),
  reviewerName: z.string().max(120),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  contentHtml: z.string().max(1_500_000),
  contentJson: z.string().max(2_000_000),
  featured: z.boolean(),
});
const sourceSchema = z
  .array(
    z.object({
      title: z.string().min(1).max(250),
      url: z
        .string()
        .max(2000)
        .refine(
          (v) => safeUrl(v) && /^https?:\/\//i.test(v),
          "Enter a valid source URL.",
        ),
    }),
  )
  .max(30);
const tagsSchema = z.array(z.string().trim().min(1).max(80)).max(30);
function parseJson(value: string, fallback: unknown) {
  if (!value) return fallback;
  try {
    return JSON.parse(value);
  } catch {
    throw new Error("Validation: Invalid editor or source data.");
  }
}
export async function savePost(
  id: string | null,
  _state: ActionState,
  form: FormData,
): Promise<ActionState> {
  await requireAdmin();
  let savedId = "";
  try {
    const title = readText(form, "title");
    const data = postSchema.parse({
      title,
      titleBn: readText(form, "titleBn"),
      excerptBn: readText(form, "excerptBn"),
      bodyBn: readText(form, "bodyBn"),
      slug: normalizedSlug(form, title),
      excerpt: readText(form, "excerpt"),
      categoryId: readText(form, "categoryId"),
      metaTitle: readText(form, "metaTitle"),
      metaDescription: readText(form, "metaDescription"),
      coverImage: readText(form, "coverImage"),
      coverAlt: readText(form, "coverAlt"),
      authorName: readText(form, "authorName"),
      reviewerName: readText(form, "reviewerName"),
      status: readText(form, "status"),
      contentHtml: String(form.get("contentHtml") || ""),
      contentJson: String(form.get("contentJson") || ""),
      featured: form.get("featured") === "on",
    });
    const keywordNames = tagsSchema.parse(
      parseJson(readText(form, "keywords"), []),
    );
    const sources = sourceSchema.parse(
      parseJson(readText(form, "sources"), []),
    );
    const cleanHtml = sanitizeArticle(data.contentHtml);
    const contentJson = parseJson(data.contentJson, null);
    if (
      contentJson !== null &&
      (!contentJson ||
        typeof contentJson !== "object" ||
        contentJson.type !== "doc" ||
        !Array.isArray(contentJson.content))
    )
      throw new Error("Validation: Invalid editor document.");
    if (
      data.status === "PUBLISHED" &&
      !cleanHtml.replace(/<[^>]*>/g, "").trim()
    )
      throw new Error("Validation: Add article content before publishing.");
    if (data.coverImage && !data.coverAlt)
      throw new Error(
        "Validation: Add descriptive alt text for your cover image.",
      );
    const {
      contentJson: _json,
      contentHtml: _html,
      coverImage,
      coverAlt,
      reviewerName,
      ...rest
    } = data;
    const saved = await prisma.$transaction(async (tx) => {
      if (!(await tx.category.findUnique({ where: { id: data.categoryId } })))
        throw new Error("Validation: Choose an existing category.");
      const previous = id ? await tx.post.findUnique({ where: { id } }) : null;
      if (id && !previous) throw new Error("Validation: Article not found.");
      const tags = [
        ...new Map(keywordNames.map((name) => [slugify(name), name])).entries(),
      ].filter(([slug]) => slug);
      const keywordIds: string[] = [];
      for (const [slug, name] of tags) {
        const tag = await tx.keyword.upsert({
          where: { slug },
          create: { slug, name },
          update: {},
        });
        keywordIds.push(tag.id);
      }
      const fields = {
        ...rest,
        contentHtml: cleanHtml,
        contentJson: contentJson ?? Prisma.JsonNull,
        coverImage: coverImage || null,
        coverAlt: coverAlt || null,
        reviewerName: reviewerName || null,
        sources,
        publishedAt:
          data.status === "PUBLISHED"
            ? previous?.publishedAt || new Date()
            : null,
      };
      return id
        ? tx.post.update({
            where: { id },
            data: {
              ...fields,
              keywords: { set: keywordIds.map((id) => ({ id })) },
            },
          })
        : tx.post.create({
            data: {
              ...fields,
              keywords: { connect: keywordIds.map((id) => ({ id })) },
            },
          });
    });
    savedId = saved.id;
  } catch (error) {
    return { error: errorMessage(error) };
  }
  revalidateTag(publicContentTag);
  redirect("/admin/posts/" + savedId + "?saved=1");
}
export async function deletePost(
  id: string,
  _state: ActionState,
): Promise<ActionState> {
  await requireAdmin();
  try {
    await prisma.post.delete({ where: { id } });
  } catch (error) {
    return { error: errorMessage(error) };
  }
  revalidateTag(publicContentTag);
  redirect("/admin/posts");
}
