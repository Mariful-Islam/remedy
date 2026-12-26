import { PublicPageGuide } from "@/components/public/public-page-guide";
import { SharePage } from "@/components/public/share-page";
import { preferences, translator } from "@/lib/preferences";
import Link from "next/link";
import type { Metadata } from "next";
import { Hero } from "@/components/public/hero";
import { TopicGrid } from "@/components/public/topic-grid";
import { ArticleGrid } from "@/components/public/article-grid";
import { getCategories, getHomePosts } from "@/lib/content";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/public/json-ld";
const title = "Natural Wellness Journal";
export const metadata: Metadata = {
  title,
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title,
    type: "website",
    siteName: SITE.name,
    description: SITE.description,
    images: [
      { url: "/images/wellness-hero.webp", alt: "Natural wellness journal" },
    ],
  },
};
export default async function Home() {
  const t = await translator();
  const [categories, { featured, latest }, { lang }] = await Promise.all([
    getCategories(),
    getHomePosts(),
    preferences(),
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
          <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-moss">{t('Find your focus', 'আপনার পছন্দের বিষয়')}</p>
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">{t('Explore by topic', 'বিষয় অনুযায়ী দেখুন')}</h2>
        </div>
        <TopicGrid categories={categories.filter((c) => !c.parentId).map(c => ({ ...c, name: lang === "bn" && c.nameBn ? c.nameBn : c.name }))} />
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-14 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-moss">{t('From the journal', 'জার্নাল থেকে')}</p>
            <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">{t('Featured reading', 'নির্বাচিত লেখা')}</h2>
          </div>
          <Link
            href="/search"
            className="text-sm font-semibold text-moss underline decoration-moss/40 underline-offset-4"
          >{t('Browse all articles', 'সব লেখা দেখুন')}</Link>
        </div>
        <ArticleGrid posts={featurePosts} headingLevel={3} />
      </section>
      {!!latestPosts.length && (
        <section className="bg-white/60">
          <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
            <h2 className="mb-6 font-serif text-3xl font-bold text-forest sm:text-4xl">{t('Latest articles', 'সাম্প্রতিক লেখা')}</h2>
            <ArticleGrid posts={latestPosts} headingLevel={3} />
          </div>
        </section>
      )}
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="rounded-[2rem] bg-forest px-7 py-10 text-white sm:p-12">
          <h2 className="max-w-xl font-serif text-3xl font-bold">{t('Your wellbeing deserves honest information.', 'আপনার সুস্থতার জন্য নির্ভরযোগ্য তথ্য।')}</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/75">
            {t("We believe curiosity, caution and evidence belong together. Learn how articles are prepared and what our content can and cannot do.", "কৌতূহল, সতর্কতা ও প্রমাণকে আমরা একসঙ্গে গুরুত্ব দিই। লেখা কীভাবে তৈরি হয় এবং এই তথ্যের সীমা কোথায়, তা জানুন।")}
          </p>
          <Link
            href="/editorial-policy"
            className="mt-6 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-semibold text-forest"
          >{t('Read our editorial policy', 'সম্পাদকীয় নীতি পড়ুন')}</Link>
        </div>
        <PublicPageGuide page="home" />
        <SharePage path="/" title={t(title, "প্রাকৃতিক সুস্থতার জার্নাল")} />
      </section>
    </>
  );
}
