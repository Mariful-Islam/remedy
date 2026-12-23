import { getAdmin } from "@/lib/auth";
import { uploadDir } from "@/lib/uploads";
import { SITE } from "@/lib/site";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import sharp from "sharp";
export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!(await getAdmin()))
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  const protocol =
    request.headers.get("x-forwarded-proto")?.split(",")[0].trim() ||
    requestUrl.protocol.slice(0, -1);
  const host = request.headers.get("host");
  // Next may normalize the Request URL internally. Compare the actual Host
  // and configured canonical origin as well, without allowing arbitrary origins.
  const allowedOrigins = new Set([requestUrl.origin, new URL(SITE.url).origin]);
  if (host && (protocol === "http" || protocol === "https")) {
    try {
      allowedOrigins.add(new URL(protocol + "://" + host).origin);
    } catch {
      /* ignore malformed Host */
    }
  }
  if (origin && !allowedOrigins.has(origin))
    return Response.json({ error: "Invalid origin" }, { status: 403 });
  try {
    const length = Number(request.headers.get("content-length") || 0);
    if (length > 10 * 1024 * 1024)
      return Response.json({ error: "File too large" }, { status: 413 });
    const file = (await request.formData()).get("file");
    if (
      !(file instanceof File) ||
      file.size > 8 * 1024 * 1024 ||
      file.size === 0
    )
      return Response.json(
        { error: "Choose an image up to 8 MB" },
        { status: 400 },
      );
    const input = Buffer.from(await file.arrayBuffer());
    const image = sharp(input, { limitInputPixels: 40_000_000 });
    const meta = await image.metadata();
    if (!["jpeg", "png", "webp"].includes(meta.format || ""))
      return Response.json(
        { error: "Only JPEG, PNG and WebP are accepted" },
        { status: 400 },
      );
    const output = await image
      .rotate()
      .resize({ width: 1800, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toBuffer();
    const name = randomUUID() + ".webp";
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, name), output, { flag: "wx" });
    return Response.json({ url: "/media/" + name });
  } catch {
    return Response.json(
      { error: "Unable to process that image" },
      { status: 400 },
    );
  }
}
