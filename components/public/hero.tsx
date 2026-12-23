import Image from "next/image";
import Link from "next/link";
import { BookOpen, ShieldCheck, Leaf } from "lucide-react";
import { primaryLink } from "@/components/ui/styles";
export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-7 lg:px-8 lg:pt-10">
      <div className="grid overflow-hidden rounded-[2rem] bg-[#e9eee4] lg:grid-cols-[1fr_1fr]">
        <div className="flex flex-col items-start justify-center px-7 py-12 sm:px-14 sm:py-16 lg:py-20">
          <div className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[.19em] text-moss">
            <Leaf size={16} /> The natural wellness journal
          </div>
          <h1 className="max-w-xl font-serif text-4xl font-bold leading-[1.09] tracking-tight text-forest sm:text-5xl lg:text-[3.7rem]">
            Wellness begins with{" "}
            <span className="italic font-normal text-moss">understanding.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#40594a] sm:text-lg">
            Explore natural wellness, learn to evaluate health information, and
            make more informed choices about recovery and care.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/search" className={primaryLink}>
              Explore the journal
            </Link>
            <Link
              href="/editorial-policy"
              className="inline-flex items-center rounded-xl border border-forest/25 px-5 py-3 text-sm font-semibold text-forest hover:bg-white/50"
            >
              Our approach
            </Link>
          </div>
        </div>
        <div className="relative min-h-[260px] overflow-hidden bg-[#d6dfcc] lg:min-h-[490px]">
          <Image
            src="/images/wellness-hero.webp"
            alt="Herbal tea, fresh botanicals and natural linen in warm daylight"
            fill
            priority
            sizes="(min-width: 1280px) 608px, (min-width: 1024px) 50vw, calc(100vw - 40px)"
            className="object-cover"
          />
        </div>
      </div>
      <div className="grid gap-5 border-b border-stone-200 px-2 py-7 sm:grid-cols-3">
        {[
          {
            icon: BookOpen,
            title: "Thoughtfully written",
            desc: "Clear, approachable articles",
          },
          {
            icon: ShieldCheck,
            title: "Health comes first",
            desc: "Careful, evidence-aware language",
          },
          {
            icon: Leaf,
            title: "Nature & wellbeing",
            desc: "Balanced perspectives on natural care",
          },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sage text-forest">
              <Icon size={20} />
            </span>
            <div>
              <p className="font-semibold text-forest">{title}</p>
              <p className="text-sm text-muted">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
