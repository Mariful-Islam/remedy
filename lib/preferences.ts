import { cookies } from "next/headers";

export async function preferences() {
  const jar = await cookies();
  return {
    lang: jar.get("rr-language")?.value === "bn" ? "bn" : "en",
    theme: jar.get("rr-theme")?.value === "dark" ? "dark" : "light",
  } as const;
}

export async function translator() {
  const { lang } = await preferences();
  return (english: string, bengali: string) => lang === "bn" ? bengali : english;
}
