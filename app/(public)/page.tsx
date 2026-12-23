import Link from "next/link";
import type { Metadata } from "next";
import { Hero } from "@/components/public/hero";
import { TopicGrid } from "@/components/public/topic-grid";
import { ArticleGrid } from "@/components/public/article-grid";
import { getCategories, getHomePosts } from "@/lib/content";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/public/json-ld";
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    type: "website",
    siteName: SITE.name,
    description: SITE.description,
    images: [
      { url: "/images/wellness-hero.webp", alt: "Natural wellness journal" },
    ],
  },
};
export default async function Home() {
  const [categories, { featured, latest }] = await Promise.all([
    getCategories(),
    getHomePosts(),
  ]);
  const featurePosts = featured.length ? featured : latest.slice(0, 3);
  const latestPosts = latest.filter((post) => !featurePosts.some((feature) => feature.id === post.id));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE.name,
          url: SITE.url,
          description: SITE.description,
          publisher: { "@type": "Organization", name: SITE.name },
        }}
      />
      <Hero />
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="mb-6">
          <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-moss">
            Find your focus
          </p>
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
            Explore by topic
          </h2>
        </div>
        <TopicGrid categories={categories.filter((c) => !c.parentId)} />
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-14 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-moss">
              From the journal
            </p>
            <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
              Featured reading
            </h2>
          </div>
          <Link
            href="/search"
            className="text-sm font-semibold text-moss underline decoration-moss/40 underline-offset-4"
          >
            Browse all articles
          </Link>
        </div>
        <ArticleGrid posts={featurePosts} />
      </section>
      {!!latestPosts.length && (
        <section className="bg-white/60">
          <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
            <h2 className="mb-6 font-serif text-3xl font-bold text-forest sm:text-4xl">
              Latest articles
            </h2>
            <ArticleGrid posts={latestPosts} />
          </div>
        </section>
      )}
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="rounded-[2rem] bg-forest px-7 py-10 text-white sm:p-12">
          <h2 className="max-w-xl font-serif text-3xl font-bold">
            Your wellbeing deserves honest information.
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/75">
            We believe curiosity, caution and evidence belong together. Learn
            how articles are prepared and what our content can and cannot do.
          </p>
          <Link
            href="/editorial-policy"
            className="mt-6 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-semibold text-forest"
          >
            Read our editorial policy
          </Link>
        </div>
      </section>
    </>
  );
}
