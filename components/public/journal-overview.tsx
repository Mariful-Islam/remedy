import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ListChecks,
  Search,
} from "lucide-react";
import { translator } from "@/lib/preferences";

const headingClass = "font-serif text-2xl font-bold text-forest sm:text-3xl";
const linkClass = "font-semibold text-moss underline underline-offset-4";

export async function JournalOverview() {
  const t = await translator();
  const features = [
    {
      icon: BookOpen,
      href: "/search",
      title: t("Wellness articles", "সুস্থতা বিষয়ক লেখা"),
      description: t(
        "Explore natural wellness topics and learn what the available research says.",
        "প্রাকৃতিক সুস্থতার নানা বিষয় এবং সেগুলো নিয়ে গবেষণায় কী জানা গেছে, তা পড়ুন।",
      ),
    },
    {
      icon: ListChecks,
      href: "/programs",
      title: t("Step-by-step programs", "ধাপে ধাপে প্রোগ্রাম"),
      description: t(
        "Browse structured routines and use a participant account to track completed steps.",
        "ধাপে সাজানো রুটিন দেখুন এবং অংশগ্রহণকারী অ্যাকাউন্টে সম্পন্ন ধাপগুলোর হিসাব রাখুন।",
      ),
    },
    {
      icon: Search,
      href: "/editorial-policy",
      title: t("Editorial standards", "সম্পাদনার মানদণ্ড"),
      description: t(
        "See how the journal handles sources, professional review, and corrections.",
        "জার্নালে কীভাবে সূত্র ব্যবহার, বিশেষজ্ঞ পর্যালোচনা ও ভুল সংশোধন করা হয়, তা জানুন।",
      ),
    },
  ];
  const steps = [
    t("Choose a topic", "একটি বিষয় বেছে নিন"),
    t("Read an article", "একটি লেখা পড়ুন"),
    t("Check its sources", "লেখার সূত্র যাচাই করুন"),
    t("Write down questions", "প্রশ্নগুলো লিখে রাখুন"),
  ];
  const faqs = [
    {
      question: t("Do I need an account to read the journal?", "জার্নাল পড়তে কি অ্যাকাউন্ট লাগবে?"),
      answer: t(
        "You can read published articles and browse programs without signing in. A participant account lets you save your program progress.",
        "প্রবেশ না করেও প্রকাশিত লেখা ও প্রোগ্রাম দেখতে পারেন। অংশগ্রহণকারী অ্যাকাউন্টে প্রোগ্রামের অগ্রগতি সংরক্ষণ করতে পারবেন।",
      ),
    },
    {
      question: t("How can I tell whether an article was reviewed?", "কোনো লেখা পর্যালোচনা করা হয়েছে কি না কীভাবে বুঝব?"),
      answer: t(
        "When a reviewer is listed, their name appears near the top of the article, below the author and publication date.",
        "পর্যালোচকের নাম দেওয়া থাকলে তা লেখার শুরুতে লেখকের নাম ও প্রকাশের তারিখের নিচে দেখা যায়।",
      ),
    },
    {
      question: t("Can I submit an article?", "আমি কি লেখা জমা দিতে পারি?"),
      answer: (
        <>
          {t("Yes. Create an author account to submit a draft for editorial review.", "হ্যাঁ। সম্পাদকীয় পর্যালোচনার জন্য খসড়া জমা দিতে একটি লেখক অ্যাকাউন্ট খুলুন।")}{" "}
          <Link href="/account" className={linkClass}>
            {t("Go to account setup", "অ্যাকাউন্ট খুলুন")}
          </Link>
        </>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-5 pb-14 lg:px-8">
      <section aria-labelledby="journal-story" className="rounded-3xl bg-sage px-6 py-7 sm:p-9">
        <h2 id="journal-story" className={headingClass}>{t("Our story", "আমাদের কথা")}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-ink">
          {t(
            "A question about natural wellness can start with a family tradition, a product label, or a headline. NatureMedi is an independent journal for readers who want to follow that question further. We bring traditional practices and research into the same conversation so you can see what is known and what is still open.",
            "প্রাকৃতিক সুস্থতা নিয়ে একটি প্রশ্নের শুরু হতে পারে পারিবারিক চর্চা, পণ্যের লেবেল বা কোনো সংবাদ শিরোনাম থেকে। সেই প্রশ্নের উত্তর আরও গভীরভাবে খুঁজতে চান যাঁরা, তাঁদের জন্য NatureMedi একটি স্বাধীন জার্নাল। আমরা প্রচলিত চর্চা ও গবেষণা নিয়ে পাশাপাশি আলোচনা করি, যাতে বোঝা যায় কী জানা গেছে আর কোন প্রশ্নগুলোর উত্তর এখনো বাকি।",
          )}
        </p>
      </section>

      <section aria-labelledby="journal-features">
        <h2 id="journal-features" className={headingClass}>{t("What you’ll find at NatureMedi", "NatureMedi-তে যা পাবেন")}</h2>
        <ul role="list" className="mt-4 grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, href, title, description }) => (
            <li key={href} className="rounded-2xl border border-stone-200 bg-white p-5">
              <span className="inline-flex rounded-xl bg-sage p-2.5 text-forest">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-lg font-semibold">
                <Link href={href} className={linkClass}>{title}</Link>
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="journal-reading-flow" className="rounded-3xl border border-stone-200 bg-white px-6 py-7 sm:p-9">
        <h2 id="journal-reading-flow" className={headingClass}>{t("How to use the journal", "জার্নাল ব্যবহারের ধাপ")}</h2>
        <ol role="list" className="mt-5 grid gap-8 md:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step} className="relative grid min-h-16 place-items-center rounded-xl bg-sage px-4 py-3 text-center font-semibold text-forest">
              {step}
              {index < steps.length - 1 && (
                <>
                  <ArrowDown size={16} aria-hidden="true" className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-moss md:hidden" />
                  <ArrowRight size={16} aria-hidden="true" className="absolute -right-6 top-1/2 hidden -translate-y-1/2 text-moss md:block" />
                </>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="journal-faq">
        <h2 id="journal-faq" className={headingClass}>{t("Frequently asked questions", "সাধারণ প্রশ্ন")}</h2>
        <div className="mt-4 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-forest [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown size={18} aria-hidden="true" className="shrink-0 group-open:rotate-180" />
              </summary>
              <p className="max-w-3xl px-5 pb-5 leading-relaxed text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
