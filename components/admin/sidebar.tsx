"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ListChecks,
  FileText,
  FolderTree,
  Tags,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { logoutAction } from "@/app/admin/(protected)/actions";
import { Preferences } from "@/components/ui/preferences";
import { useState } from "react";
const links = [
  { label: "Dashboard", bn: "ড্যাশবোর্ড", href: "/admin", Icon: LayoutDashboard },
  { label: "Programs", bn: "প্রোগ্রাম", href: "/admin/programs", Icon: ListChecks },
  { label: "Articles", bn: "লেখা", href: "/admin/posts", Icon: FileText },
  { label: "Categories", bn: "বিভাগ", href: "/admin/categories", Icon: FolderTree },
  { label: "Keywords", bn: "কীওয়ার্ড", href: "/admin/keywords", Icon: Tags },
];
export function Sidebar({ username, lang, theme }: { username: string; lang: string; theme: string }) {
  const t = (en: string, bn: string) => lang === "bn" ? bn : en;
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const nav = (
    <>
      <div className="mb-10 px-2">
        <Logo />
        <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-muted">
          {t("Content management", "বিষয়বস্তু পরিচালনা")}
        </p>
      </div>
      <nav aria-label={t("Admin navigation", "অ্যাডমিন নেভিগেশন")} className="space-y-1">
        {links.map(({ href, label, bn, Icon }) => {
          const active =
            href === "/admin" ? path === href : path.startsWith(href);
          return (
            <Link
              key={href}
              onClick={() => setOpen(false)}
              href={href}
              aria-current={active ? "page" : undefined}
              className={
                "flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold " +
                (active
                  ? "bg-forest text-white"
                  : "text-muted hover:bg-sage hover:text-forest")
              }
            >
              <Icon size={19} />
              {lang === "bn" ? bn : label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto border-t border-stone-200 pt-5">
        <div className="mb-2 hidden lg:block"><Preferences lang={lang} theme={theme} /></div>
        <Link
          href="/"
          target="_blank"
          className="mb-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-sage"
        >
          <ExternalLink size={18} />
          {t("View website", "ওয়েবসাইট দেখুন")}
        </Link>
        <div className="flex items-center gap-2 rounded-xl bg-cream p-3">
          <span className="grid size-9 place-items-center rounded-full bg-sage font-bold text-forest">
            {username[0].toUpperCase()}
          </span>
          <span className="min-w-0 flex-1 truncate text-sm font-semibold">
            {username}
          </span>
          <form action={logoutAction}>
            <button
              className="rounded-lg p-2 text-muted hover:bg-white"
              title={t("Sign out", "বেরিয়ে যান")}
              aria-label={t("Sign out", "বেরিয়ে যান")}
            >
              <LogOut size={18} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-stone-200 bg-white p-5 lg:flex">
        {nav}
      </aside>
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-stone-200 bg-white p-4 lg:hidden">
        <Logo />
        <div className="flex items-center gap-2"><Preferences lang={lang} theme={theme} /><button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? t("Close menu", "মেনু বন্ধ করুন") : t("Open menu", "মেনু খুলুন")}
          className="rounded-lg border border-stone-200 p-2"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button></div>
      </div>
      {open && (
        <aside className="popover-enter fixed inset-x-0 top-[73px] z-40 flex max-h-[85vh] flex-col overflow-auto border-b border-stone-200 bg-white p-5 shadow-xl lg:hidden">
          {nav}
        </aside>
      )}
    </>
  );
}
