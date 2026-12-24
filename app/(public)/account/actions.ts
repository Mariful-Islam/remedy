"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { endMemberSession, requireMember, startMemberSession } from "@/lib/members";
import { sanitizeArticle } from "@/lib/sanitize";
import { slugify } from "@/lib/site";
import { translator } from "@/lib/preferences";
import type { ActionState } from "@/lib/action-state";

const dummyHash = hashPassword("member-login-placeholder");
const credentials = z.object({
  username: z.string().trim().toLowerCase().regex(/^[a-z0-9._-]{3,40}$/),
  password: z.string().min(10).max(128),
});

async function limited(scope: string, username: string, max: number) {
  const request = await headers();
  const ip = request.get("x-real-ip") || request.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const window = Math.floor(Date.now() / 900_000);
  const key = createHash("sha256").update(`member:${scope}:${ip}:${username}:${window}`).digest("hex");
  const attempt = await prisma.loginThrottle.upsert({
    where: { key }, create: { key, attempts: 1 }, update: { attempts: { increment: 1 } },
  });
  return attempt.attempts > max;
}

export async function memberAccess(register: boolean, _state: ActionState, form: FormData): Promise<ActionState> {
  const t = await translator();
  const parsed = credentials.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: t("Use a 3–40 character username and a password of at least 10 characters.", "৩–৪০ অক্ষরের ব্যবহারকারীর নাম ও অন্তত ১০ অক্ষরের পাসওয়ার্ড দিন।") };
  const { username, password } = parsed.data;
  if (await limited(register ? "register" : "login-ip", "", register ? 15 : 60) ||
      (!register && await limited("login-user", username, 8))) {
    return { error: t("Too many attempts. Try again later.", "অনেকবার চেষ্টা করা হয়েছে। পরে আবার চেষ্টা করুন।") };
  }
  let memberId: string;
  if (register) {
    const details = z.object({ name: z.string().trim().min(2).max(100), role: z.enum(["AUTHOR", "PARTICIPANT"]) }).safeParse(Object.fromEntries(form));
    if (!details.success) return { error: t("Enter your name and choose an account type.", "আপনার নাম ও অ্যাকাউন্টের ধরন দিন।") };
    try {
      const member = await prisma.member.create({ data: { ...details.data, username, passwordHash: hashPassword(password) } });
      memberId = member.id;
    } catch (error) {
      if (typeof error !== "object" || error === null || !("code" in error) || error.code !== "P2002") throw error;
      return { error: t("That username is already taken.", "এই ব্যবহারকারীর নামটি ইতিমধ্যে ব্যবহৃত হয়েছে।") };
    }
  } else {
    const member = await prisma.member.findUnique({ where: { username } });
    if (!verifyPassword(password, member?.passwordHash ?? dummyHash) || !member) {
      return { error: t("Incorrect username or password.", "ব্যবহারকারীর নাম বা পাসওয়ার্ড ভুল।") };
    }
    memberId = member.id;
  }
  await startMemberSession(memberId);
  redirect("/account");
}

export async function memberLogout() {
  await endMemberSession();
  redirect("/account");
}

export async function submitArticle(_state: ActionState, form: FormData): Promise<ActionState> {
  const member = await requireMember();
  if (member.role !== "AUTHOR") return { error: "An author account is required." };
  const t = await translator();
  const parsed = z.object({
    title: z.string().trim().min(3).max(120), excerpt: z.string().trim().min(10).max(320),
    categoryId: z.string().min(1), body: z.string().trim().min(20).max(80_000),
  }).safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: t("Complete all article fields before submitting.", "জমা দেওয়ার আগে লেখার সব ঘর পূরণ করুন।") };
  const { body, ...data } = parsed.data;
  if (!(await prisma.category.findUnique({ where: { id: data.categoryId }, select: { id: true } }))) {
    return { error: t("Choose an existing category.", "বিদ্যমান একটি বিভাগ বেছে নিন।") };
  }
  const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const contentHtml = sanitizeArticle(body.split(/\n\s*\n/).map(paragraph => `<p>${escape(paragraph).replace(/\r?\n/g, "<br>")}</p>`).join(""));
  const contentJson = { type: "doc", content: body.split(/\n\s*\n/).map(paragraph => ({
    type: "paragraph", content: [{ type: "text", text: paragraph }],
  })) };
  const slug = (slugify(data.title).slice(0, 90).replace(/-+$/, "") || "article") + "-" + crypto.randomUUID().slice(0, 12);
  await prisma.post.create({
    data: { ...data, slug, memberId: member.id, authorName: member.name, contentHtml, contentJson,
      metaTitle: data.title, metaDescription: data.excerpt },
  });
  revalidatePath("/admin/posts");
  revalidatePath("/account");
  redirect("/account?submitted=1");
}
