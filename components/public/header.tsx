
import { Search } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/ui/logo";
import { getCategories } from "@/lib/content";
import { pathPart } from "@/lib/site";
import {
  preferences,
  translator,
} from "@/lib/preferences";
import { Preferences } from "@/components/ui/preferences";

import {
  CategoryBranch,
  MobileMenu,
  TopicMenu,
} from "./header-menu";

export async function Header() {
  const [categories, settings, t] = await Promise.all([
    getCategories(),
    preferences(),
    translator(),
  ]);

  const displayName = (
    category: (typeof categories)[number]
  ) =>
    settings.lang === "bn" && category.nameBn
      ? category.nameBn
      : category.name;

  // Build category hierarchy once
  const byParent = new Map<
    string | null,
    typeof categories
  >();

  for (const category of categories) {
    const siblings =
      byParent.get(category.parentId) ?? [];

    siblings.push(category);
    byParent.set(category.parentId, siblings);
  }

  function branch(
    category: (typeof categories)[number]
  ) {
    const children =
      byParent.get(category.id) ?? [];

    return (
      <CategoryBranch
        key={category.id}
        name={displayName(category)}
        href={
          "/category/" + pathPart(category.slug)
        }
        expandLabel={t(
          "Expand subcategories",
          "উপবিভাগ দেখুন"
        )}
      >
        {children.length
          ? children.map(branch)
          : null}
      </CategoryBranch>
    );
  }

  const roots = byParent.get(null) ?? [];

  // No individual category card wrappers
  // No nested grid container
  const topics = roots.length ? (
    roots.map(branch)
  ) : (
    <p className="col-span-full text-sm text-muted">
      {t(
        "Topics coming soon.",
        "শীঘ্রই বিষয় যোগ হবে।"
      )}
    </p>
  );

  const links = [
    ["/", t("Home", "প্রচ্ছদ")],
    ["/search", t("Journal", "জার্নাল")],
    ["/programs", t("Programs", "প্রোগ্রাম")],
    [
      "/editorial-policy",
      t("Our approach", "আমাদের পদ্ধতি"),
    ],
    ["/account", t("Account", "অ্যাকাউন্ট")],
  ];

  const search = (
    <form
      action="/search"
      role="search"
      className="
        flex min-w-0 items-center
        rounded-xl border border-stone-200
        bg-white px-3
        transition-colors
        focus-within:border-forest/50
      "
    >
      <input
        name="q"
        type="search"
        placeholder={t(
          "Search articles",
          "লেখা খুঁজুন"
        )}
        aria-label={t(
          "Search articles",
          "লেখা খুঁজুন"
        )}
        className="
          min-w-0 flex-1
          bg-transparent
          px-0 py-2.5
          text-sm text-ink
          outline-none
          placeholder:text-muted
        "
      />

      <button
        type="submit"
        aria-label={t("Search", "খুঁজুন")}
        className="
          flex h-9 w-9 shrink-0
          items-center justify-center
          text-muted
          transition-colors
          hover:text-moss
        "
      >
        <Search size={17} />
      </button>
    </form>
  );

  return (
    <header
      className="
        sticky top-0 z-40
        border-b border-stone-200/80
        bg-cream
      "
    >
      <div
        className="
          mx-auto flex h-[76px]
          max-w-7xl
          items-center justify-between
          gap-3 px-4
          lg:gap-4 lg:px-6
          xl:gap-5 xl:px-8
        "
      >
        {/* Brand */}
        <div className="shrink-0">
          <Logo />
        </div>

        {/* Desktop navigation */}
        <nav
          aria-label={t(
            "Main navigation",
            "প্রধান নেভিগেশন"
          )}
          className="
            hidden h-full
            min-w-0 items-center
            justify-center
            gap-3 text-sm
            font-semibold
            lg:flex xl:gap-5
          "
        >
          <TopicMenu
            label={t(
              "Explore topics",
              "বিষয় দেখুন"
            )}
          >
            {topics}
          </TopicMenu>

          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="
                inline-flex h-full
                items-center
                whitespace-nowrap
                text-ink
                transition-colors duration-150
                hover:text-moss
                focus-visible:rounded-sm
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-forest
              "
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Header actions */}
        <div
          className="
            flex shrink-0
            items-center gap-1.5
            xl:gap-2
          "
        >
          <div className="hidden w-40 xl:block">
            {search}
          </div>

          <Preferences {...settings} />

          {/* Mobile navigation */}
          <MobileMenu
            labels={{
              menu: t("Menu", "মেনু"),
              close: t(
                "Close menu",
                "মেনু বন্ধ করুন"
              ),
            }}
          >
            {/* Search */}
            <div className="mb-6">
              {search}
            </div>

            {/* Main links */}
            <div className="space-y-1">
              {links.map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="
                    flex min-h-11
                    items-center
                    rounded-lg
                    px-2
                    text-sm font-semibold
                    text-ink
                    transition-colors
                    hover:text-moss
                  "
                >
                  {label}
                </Link>
              ))}
            </div>

            <div className="my-5 border-t border-stone-200" />

            {/* Topics */}
            <p
              className="
                mb-3
                text-xs font-semibold
                uppercase tracking-wider
                text-muted
              "
            >
              {t("Topics", "বিষয়")}
            </p>

            <div className="space-y-1">
              {topics}
            </div>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
