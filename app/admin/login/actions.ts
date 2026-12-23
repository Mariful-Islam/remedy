"use server";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createHash } from "node:crypto";
import { prisma } from "@/lib/db";
import { verifyPassword, hashPassword } from "@/lib/password";
import { createSession } from "@/lib/auth";
import type { ActionState } from "@/lib/action-state";
const DUMMY_HASH = hashPassword("dummy-password-to-equalize");
export async function loginAction(
  _state: ActionState,
  form: FormData,
): Promise<ActionState> {
  const username = String(form.get("username") || "")
    .trim()
    .toLowerCase()
    .slice(0, 80);
  const password = String(form.get("password") || "").slice(0, 256);
  if (!username || !password)
    return { error: "Enter your username and password." };
  const h = await headers();
  const ip =
    h.get("x-real-ip") ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  const key = createHash("sha256")
    .update(username + "|" + ip)
    .digest("hex");
  const windowStart = new Date(Date.now() - 15 * 60 * 1000);
  const throttle = await prisma.loginThrottle.findUnique({ where: { key } });
  if (throttle && throttle.lastAttempt > windowStart && throttle.attempts >= 8)
    return { error: "Too many attempts. Try again in 15 minutes." };
  const admin = await prisma.admin.findUnique({ where: { username } });
  if (!verifyPassword(password, admin?.passwordHash || DUMMY_HASH) || !admin) {
    await prisma.loginThrottle.upsert({
      where: { key },
      create: { key, attempts: 1 },
      update: {
        attempts:
          throttle && throttle.lastAttempt > windowStart ? { increment: 1 } : 1,
        lastAttempt: new Date(),
      },
    });
    return { error: "Incorrect username or password." };
  }
  await prisma.loginThrottle.deleteMany({ where: { key } });
  await prisma.session.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  await createSession(admin.id);
  redirect("/admin");
}
