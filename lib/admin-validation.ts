import { z } from "zod";
import { slugify, safeUrl } from "./site";
export const slugSchema = z
  .string()
  .trim()
  .min(1)
  .max(120)
  .regex(
    /^[\p{L}\p{N}\p{M}]+(?:-[\p{L}\p{N}\p{M}]+)*$/u,
    "Use lowercase letters, numbers and hyphens.",
  );
export function readText(form: FormData, key: string) {
  return String(form.get(key) || "").trim();
}
export function normalizedSlug(form: FormData, name: string) {
  return slugify(readText(form, "slug") || name);
}
export function errorMessage(error: unknown) {
  if (error instanceof z.ZodError)
    return error.issues[0]?.message || "Check the fields.";
  if (error && typeof error === "object" && "code" in error) {
    if (error.code === "P2002")
      return "That slug already exists. Choose a unique slug.";
    if (error.code === "P2003")
      return "This item is still in use. Move or remove its dependent items first.";
    if (error.code === "P2034")
      return "Another update occurred at the same time. Try again.";
  }
  if (error instanceof Error && error.message.startsWith("Validation: "))
    return error.message.slice(12);
  console.error(error);
  return "Unable to save changes. Please try again.";
}
export const urlField = z
  .string()
  .max(2000)
  .refine((v) => !v || safeUrl(v), "Use a valid HTTP(S) or local image URL.");
