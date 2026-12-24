"use client";

import { Moon, Sun } from "lucide-react";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export function Preferences({ lang, theme }: { lang: string; theme: string }) {
  const [dark, setDark] = useState(theme === "dark");
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const cookie = (name: string, value: string) => {
    document.cookie = `${name}=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
  };
  return <div className="flex shrink-0 items-center gap-1">
    <button type="button" className="rounded-full border border-stone-200 p-2 text-forest hover:bg-sage" aria-label={lang === "bn" ? "রাতের মোড" : "Night mode"} aria-pressed={dark} onClick={() => {
      const next = dark ? "light" : "dark";
      cookie("rr-theme", next);
      document.documentElement.dataset.theme = next;
      setDark(!dark);
    }}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
    <button type="button" disabled={pending} className="rounded-full border border-stone-200 px-2.5 py-1.5 text-sm font-semibold text-forest hover:bg-sage" aria-label={lang === "bn" ? "Switch to English" : "বাংলায় দেখুন"} onClick={() => {
      cookie("rr-language", lang === "bn" ? "en" : "bn");
      startTransition(() => router.refresh());
    }}>{lang === "bn" ? "EN" : "বাংলা"}</button>
  </div>;
}
