import { preferences, translator } from "@/lib/preferences";
import { CoverImage } from "./cover-image";
import Link from "next/link";
import { Leaf, Clock3 } from "lucide-react";
import type { ArticleCardPost } from "@/lib/content";
import { formatDate, pathPart, readingTime } from "@/lib/site";
export async function ArticleCard({ post, headingLevel }: { post: ArticleCardPost; headingLevel: 2 | 3 }) {
  const [{ lang }, t] = await Promise.all([preferences(), translator()]);
  const local = (english: string, bengali: string) => lang === "bn" && bengali ? bengali : english;
  const title = local(post.title, post.titleBn);
  const minutes = readingTime(local(post.contentHtml, post.bodyBn));
  const Heading = headingLevel === 3 ? "h3" : "h2";
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-sage">
        {post.coverImage ? (
          <CoverImage
            src={post.coverImage}
            alt={post.coverAlt || ""}
            sizes="(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, calc(100vw - 40px)"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-sage to-emerald-50">
            <Leaf className="size-16 text-moss/50" strokeWidth={1} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-moss">
          {local(post.category.name, post.category.nameBn)}
        </p>
        <Heading className="font-serif text-[1.45rem] font-bold leading-snug text-forest">
          <Link
            href={"/articles/" + pathPart(post.slug)}
            className="hover:underline after:absolute after:inset-0 group-focus-within:underline"
          >
            {title}
          </Link>
        </Heading>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
          {local(post.excerpt, post.excerptBn)}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-5 text-xs text-muted">
          <time dateTime={new Date(post.publishedAt || post.createdAt).toISOString()}>
            {formatDate(post.publishedAt || post.createdAt, lang)}
          </time>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1.5">
            <Clock3 size={13} />
            {t(`${minutes} min read`, `${minutes.toLocaleString("bn-BD")} মিনিটের পড়া`)}
          </span>
        </div>
      </div>
    </article>
  );
}
