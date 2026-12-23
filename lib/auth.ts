import "server-only";
import { randomBytes, createHash } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "./db";
const COOKIE = "wellness_admin_session";
const digest = (token: string) =>
  createHash("sha256").update(token).digest("hex");
const MAX_AGE = 60 * 60 * 24 * 7;
export async function createSession(adminId: string) {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + MAX_AGE * 1000);
  await prisma.session.create({
    data: { adminId, tokenHash: digest(token), expiresAt },
  });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure:
      process.env.NODE_ENV === "production" &&
      process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://"),
    path: "/",
    expires: expiresAt,
  });
}
export async function getAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const session = await prisma.session.findUnique({
    where: { tokenHash: digest(token) },
    include: { admin: true },
  });
  if (!session || session.expiresAt <= new Date()) return null;
  return { id: session.admin.id, username: session.admin.username };
}
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
export async function logout() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token)
    await prisma.session.deleteMany({ where: { tokenHash: digest(token) } });
  jar.delete(COOKIE);
}
