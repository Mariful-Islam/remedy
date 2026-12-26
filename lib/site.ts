export const SITE = {
  name: "NatureMedi",
  description:
    "An independent editorial library exploring natural wellness, evidence, and informed approaches to care.",
  url: (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/+$/,
    "",
  ),
};
export const absoluteUrl = (path: string) =>
  new URL(path, SITE.url + "/").toString();
export const slugify = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
export const formatDate = (date: Date | string, locale = "en") =>
  new Intl.DateTimeFormat(locale, {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
export const readingTime = (html: string) =>
  Math.max(
    1,
    Math.ceil(
      html
        .replace(/<[^>]*>/g, " ")
        .trim()
        .split(/\s+/).length / 220,
    ),
  );
export function safeUrl(value: string) {
  if (!value) return false;
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\"))
    return true;
  try {
    return ["https:", "http:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}
export function pathPart(value: string) {
  return encodeURIComponent(value);
}
