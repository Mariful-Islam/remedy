import { Search } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { getCategories } from "@/lib/content";
import { pathPart } from "@/lib/site";
import { MobileMenu, TopicMenu } from "./header-menu";

export async function Header() {
  const categories = await getCategories();
  const byParent = new Map<string | null, typeof categories>();
  for (const category of categories) {
    const siblings = byParent.get(category.parentId);
    if (siblings) siblings.push(category);
    else byParent.set(category.parentId, [category]);
  }
  const roots = byParent.get(null) ?? [];
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-cream">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Logo />
        <nav
          className="hidden items-center gap-7 text-sm font-semibold lg:flex"
          aria-label="Main navigation"
        >
          <Link href="/" className="hover:text-moss">
            Home
          </Link>
          <TopicMenu>
            {roots.length ? (
              <div className="grid max-h-[min(72vh,42rem)] grid-cols-2 gap-x-8 gap-y-7 overflow-y-auto sm:grid-cols-3 xl:grid-cols-4">
                {roots.map((c) => (
                  <section key={c.id} className="min-w-0 border-l border-stone-200 pl-4 first:border-0 first:pl-0">
                    <Link prefetch={false} href={"/category/" + pathPart(c.slug)} className="block text-base font-bold text-forest hover:text-moss">{c.name}</Link>
                    <div className="mt-3 space-y-3">
                      {(byParent.get(c.id) ?? []).map((child) => (
                        <div key={child.id}>
                          <Link className="block py-1 text-sm font-semibold text-ink hover:text-moss" prefetch={false} href={"/category/" + pathPart(child.slug)}>{child.name}</Link>
                          {(byParent.get(child.id) ?? []).map((leaf) => (
                            <Link key={leaf.id} className="block break-words py-1 pl-2 text-sm text-muted hover:text-forest" prefetch={false} href={"/category/" + pathPart(leaf.slug)}>{leaf.name}</Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <p className="p-3 text-muted">Topics coming soon.</p>
            )}
          </TopicMenu>
          <Link href="/search" className="hover:text-moss">
            All articles
          </Link>
          <Link href="/editorial-policy" className="hover:text-moss">
            Our approach
          </Link>
        </nav>
        <form
          action="/search"
          className="hidden items-center rounded-full border border-stone-200 bg-white px-3 focus-within:ring-2 focus-within:ring-moss lg:flex"
        >
          <button type="submit" aria-label="Search" className="p-1 text-muted hover:text-forest">
            <Search size={17} />
          </button>
          <input
            name="q"
            placeholder="Search articles"
            aria-label="Search articles"
            className="w-36 bg-transparent p-2.5 text-sm outline-none"
          />
        </form>
        <MobileMenu>
          <form
            action="/search"
            className="mb-4 flex rounded-lg border border-stone-200"
          >
            <input
              name="q"
              placeholder="Search articles"
              aria-label="Search articles"
              className="min-w-0 flex-1 rounded-lg px-3 py-2.5 outline-none"
            />
            <button aria-label="Search" className="px-3">
              <Search size={18} />
            </button>
          </form>
          <Link className="block py-2 font-semibold" href="/">
            Home
          </Link>
          <Link className="block py-2 font-semibold" href="/search">
            All articles
          </Link>
          <Link className="block py-2 font-semibold" href="/editorial-policy">
            Our approach
          </Link>
          <p className="mt-3 border-t border-stone-200 pt-3 text-sm font-semibold text-muted">
            Topics
          </p>
          {roots.map((c) => (
            <div key={c.id}>
              <Link className="block py-2" prefetch={false} href={"/category/" + pathPart(c.slug)}>{c.name}</Link>
              {(byParent.get(c.id) ?? []).map((child) => (
                <div key={child.id} className="ml-4 border-l border-stone-200 pl-3">
                  <Link className="block py-1.5 text-sm text-muted hover:text-forest" prefetch={false} href={"/category/" + pathPart(child.slug)}>{child.name}</Link>
                  {(byParent.get(child.id) ?? []).map((leaf) => <Link key={leaf.id} className="block py-1.5 pl-3 text-sm text-muted hover:text-forest" prefetch={false} href={"/category/" + pathPart(leaf.slug)}>{leaf.name}</Link>)}
                </div>
              ))}
            </div>
          ))}
        </MobileMenu>
      </div>
    </header>
  );
}
