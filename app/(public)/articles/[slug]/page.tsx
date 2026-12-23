import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock3, CalendarDays, UserRound, ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/db";
import {
  articleCardSelect,
  categoryPath,
  getCategories,
  published,
  postInclude,
} from "@/lib/content";
import {
  absoluteUrl,
  formatDate,
  pathPart,
  readingTime,
  SITE,
  safeUrl,
} from "@/lib/site";
import { CoverImage } from "@/components/public/cover-image";
import { ArticleBody } from "@/components/public/article-body";
import { ArticleGrid } from "@/components/public/article-grid";
import { primaryLink } from "@/components/ui/styles";
import { JsonLd } from "@/components/public/json-ld";
import { cache } from "react";
const getPost = cache(async (slug: string) =>
  prisma.post.findFirst({
    where: { slug, ...published },
    include: postInclude,
  }),
);
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post)
    return {
      title: "Article not found",
      robots: { index: false, follow: false },
    };
  const canonical = "/articles/" + pathPart(post.slug);
  const image = post.coverImage || "/images/wellness-hero.webp";
  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    alternates: { canonical },
    keywords: post.keywords.map((k) => k.name),
    authors: [{ name: post.authorName }],
    openGraph: {
      type: "article",
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      url: canonical,
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      authors: [post.authorName],
      section: post.category.name,
      tags: post.keywords.map((k) => k.name),
      images: [{ url: image, alt: post.coverAlt || post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      images: [image],
    },
  };
}
export default async function ArticlePage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const [categories, related] = await Promise.all([
    getCategories(),
    prisma.post.findMany({
      where: { ...published, categoryId: post.categoryId, id: { not: post.id } },
      select: articleCardSelect,
      orderBy: { publishedAt: "desc" },
      take: 3,
    }),
  ]);
  const crumbs = categoryPath(post.categoryId, categories);
  const sources = Array.isArray(post.sources)
    ? post.sources.filter(
        (entry): entry is { title: string; url: string } =>
          !!entry &&
          typeof entry === "object" &&
          !Array.isArray(entry) &&
          typeof entry.title === "string" &&
          typeof entry.url === "string" &&
          safeUrl(entry.url),
      )
    : [];
  const url = absoluteUrl("/articles/" + pathPart(post.slug));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.metaDescription || post.excerpt,
          mainEntityOfPage: url,
          url,
          author: { "@type": "Person", name: post.authorName },
          publisher: { "@type": "Organization", name: SITE.name },
          image: absoluteUrl(post.coverImage || "/images/wellness-hero.webp"),
          datePublished: post.publishedAt?.toISOString(),
          dateModified: post.updatedAt.toISOString(),
          articleSection: post.category.name,
          keywords: post.keywords.map((k) => k.name).join(", "),
          citation: sources.map((s) => s.url),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { name: "Home", url: absoluteUrl("/") },
            ...crumbs.map((c) => ({
              name: c.name,
              url: absoluteUrl("/category/" + pathPart(c.slug)),
            })),
            { name: post.title, url },
          ].map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: item.url,
          })),
        }}
      />
      <article className="mx-auto max-w-7xl px-5 pb-12 pt-10 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap gap-2 text-sm text-muted"
        >
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.id}>
              {" "}
              /{" "}
              <Link
                className="hover:underline"
                href={"/category/" + pathPart(c.slug)}
              >
                {c.name}
              </Link>
            </span>
          ))}
        </nav>
        <Link
          className="text-xs font-bold uppercase tracking-widest text-moss"
          href={"/category/" + pathPart(post.category.slug)}
        >
          {post.category.name}
        </Link>
        <h1 className="mt-3 font-serif text-4xl font-bold leading-tight tracking-tight text-forest sm:text-5xl lg:text-6xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted sm:text-xl">
          {post.excerpt}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-stone-200 py-4 text-sm text-muted">
          <span className="flex items-center gap-1.5">
            <UserRound size={16} />
            {post.authorName}
          </span>
          <time
            className="flex items-center gap-1.5"
            dateTime={post.publishedAt!.toISOString()}
          >
            <CalendarDays size={16} />
            {formatDate(post.publishedAt!)}
          </time>
          <span className="flex items-center gap-1.5">
            <Clock3 size={16} />
            {readingTime(post.contentHtml)} min read
          </span>
        </div>
        {post.reviewerName && (
          <p className="mt-3 flex items-center gap-2 text-sm text-moss">
            <ShieldCheck size={16} /> Reviewed by {post.reviewerName}
          </p>
        )}
        {post.coverImage && (
          <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl">
            <CoverImage src={post.coverImage} alt={post.coverAlt || ""} sizes="(min-width: 1280px) 1216px, (min-width: 1024px) calc(100vw - 64px), calc(100vw - 40px)" priority className="h-full w-full object-cover" />
          </div>
        )}
        <div className="mb-5 mt-8 rounded-xl border border-sage bg-sage/50 px-4 py-3 text-sm leading-relaxed text-forest">
          <strong>Health information:</strong> This article is educational and
          does not replace professional medical advice. Discuss individual care
          decisions with a qualified healthcare professional.
        </div>
        <ArticleBody html={post.contentHtml} />
        {!!sources.length && (
          <section className="mt-8 border-t border-stone-200 pt-6">
            <h2 className="font-serif text-2xl font-bold text-forest">
              Sources &amp; further reading
            </h2>
            <ul className="mt-3 space-y-2">
              {sources.map((source, i) => (
                <li key={i}>
                  <a
                    className="text-moss underline"
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {source.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <p className="mt-8 text-sm text-muted">
          Last updated{" "}
          <time dateTime={post.updatedAt.toISOString()}>
            {formatDate(post.updatedAt)}
          </time>
        </p>
        {!!post.keywords.length && (
          <div className="mt-4 flex flex-wrap gap-2">
            {post.keywords.map((k) => (
              <Link
                key={k.id}
                href={"/keyword/" + pathPart(k.slug)}
                className="rounded-full bg-sage px-4 py-2 text-sm font-semibold text-forest"
              >
                {k.name}
              </Link>
            ))}
          </div>
        )}
        <div className="mt-8">
          <Link href="/search" className={primaryLink}>Browse the article library</Link>
        </div>
      </article>
      {!!related.length && (
        <section className="mx-auto max-w-7xl px-5 pb-14 lg:px-8">
          <h2 className="mb-6 font-serif text-3xl font-bold text-forest">
            Related reading
          </h2>
          <ArticleGrid posts={related} />
        </section>
      )}
    </>
  );
}
