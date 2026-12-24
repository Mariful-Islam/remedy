import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";

const cookieName = "rr-member";
const digest = (token: string) => createHash("sha256").update(token).digest("hex");

export async function startMemberSession(memberId: string) {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 7 * 86400_000);
  await endMemberSession();
  await prisma.memberSession.deleteMany({ where: { expiresAt: { lte: new Date() } } });
  await prisma.memberSession.create({ data: { tokenHash: digest(token), memberId, expiresAt } });
  (await cookies()).set(cookieName, token, {
    expires: expiresAt, httpOnly: true, sameSite: "lax", path: "/",
    secure: process.env.NODE_ENV === "production" && process.env.SITE_URL?.startsWith("https://"),
  });
}

export async function getMember() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const session = await prisma.memberSession.findUnique({
    where: { tokenHash: digest(token) },
    include: { member: { select: { id: true, name: true, role: true } } },
  });
  return session && session.expiresAt > new Date() ? session.member : null;
}

export async function requireMember() {
  const member = await getMember();
  if (!member) redirect("/account");
  return member;
}

export async function endMemberSession() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token) await prisma.memberSession.deleteMany({ where: { tokenHash: digest(token) } });
  jar.delete(cookieName);
}
