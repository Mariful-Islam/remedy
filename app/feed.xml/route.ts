import { prisma } from "@/lib/db";
import { published } from "@/lib/content";
import { SITE, absoluteUrl, pathPart } from "@/lib/site";
export const dynamic = "force-dynamic";
const escape = (s: string) =>
  s.replace(
    /[<>&"']/g,
    (c) =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        '"': "&quot;",
        "'": "&apos;",
      })[c]!,
  );
export async function GET() {
  const posts = await prisma.post.findMany({
    where: published,
    orderBy: { publishedAt: "desc" },
    take: 50,
  });
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>' +
    escape(SITE.name) +
    "</title><link>" +
    escape(SITE.url) +
    "</link><description>" +
    escape(SITE.description) +
    "</description>" +
    posts
      .map(
        (p) =>
          "<item><title>" +
          escape(p.title) +
          "</title><link>" +
          escape(absoluteUrl("/articles/" + pathPart(p.slug))) +
          "</link><guid>" +
          escape(absoluteUrl("/articles/" + pathPart(p.slug))) +
          "</guid><description>" +
          escape(p.excerpt) +
          "</description><pubDate>" +
          p.publishedAt!.toUTCString() +
          "</pubDate></item>",
      )
      .join("") +
    "</channel></rss>";
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
