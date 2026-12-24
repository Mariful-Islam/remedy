import { translator } from "@/lib/preferences";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, ShieldCheck, Leaf } from "lucide-react";
import { primaryLink } from "@/components/ui/styles";
export async function Hero() {
  const t = await translator();
  return (
    <section className="mx-auto max-w-7xl px-5 pt-7 lg:px-8 lg:pt-10">
      <div className="grid overflow-hidden rounded-[2rem] app-surface bg-[#e9eee4] lg:grid-cols-[1fr_1fr]">
        <div className="flex flex-col items-start justify-center px-7 py-12 sm:px-14 sm:py-16 lg:py-20">
          <div className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[.19em] text-moss">
            <Leaf size={16} /> {t("The natural wellness journal", "প্রাকৃতিক সুস্থতার জার্নাল")}
          </div>
          <h1 className="max-w-xl font-serif text-4xl font-bold leading-[1.09] tracking-tight text-forest sm:text-5xl lg:text-[3.7rem]">
            {t("Wellness begins with", "সুস্থতার শুরু")}{" "}
            <span className="italic font-normal text-moss">{t('understanding.', 'বোঝাপড়া থেকে।')}</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed hero-copy text-[#40594a] sm:text-lg">{t('Explore natural wellness, learn to evaluate health information, and\n            make more informed choices about recovery and care.', 'প্রাকৃতিক সুস্থতা সম্পর্কে জানুন, স্বাস্থ্যতথ্য যাচাই করতে শিখুন এবং যত্নের বিষয়ে জেনে সিদ্ধান্ত নিন।')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/search" className={primaryLink}>{t('Explore the journal', 'জার্নাল দেখুন')}</Link>
            <Link
              href="/programs"
              className="inline-flex items-center rounded-xl border border-forest/25 px-5 py-3 text-sm font-semibold text-forest hover:bg-white/50"
            >{t('Our approach', 'আমাদের পদ্ধতি')}</Link>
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
            title: t("Thoughtfully written", "যত্ন নিয়ে লেখা"),
            desc: t("Clear, approachable articles", "সহজ ও স্পষ্ট লেখা"),
          },
          {
            icon: ShieldCheck,
            title: t("Health comes first", "স্বাস্থ্য সবার আগে"),
            desc: t("Careful, evidence-aware language", "প্রমাণভিত্তিক ও সতর্ক ভাষা"),
          },
          {
            icon: Leaf,
            title: t("Nature & wellbeing", "প্রকৃতি ও সুস্থতা"),
            desc: t("Balanced perspectives on natural care", "প্রাকৃতিক যত্ন নিয়ে ভারসাম্যপূর্ণ আলোচনা"),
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
