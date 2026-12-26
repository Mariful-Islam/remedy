import { PageInformation } from "@/components/public/page-information";
import { SharePage } from "@/components/public/share-page";
import { translator } from "@/lib/preferences";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Editorial policy",
  description:
    "Our standards for responsible wellness content and informed decision-making.",
  alternates: { canonical: "/editorial-policy" },
};
export default async function EditorialPolicy() {
  const t = await translator();
  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <h1 className="font-serif text-4xl font-bold text-forest sm:text-5xl">{t('Editorial policy', 'সম্পাদকীয় নীতি')}</h1>
      <div className="mt-8 space-y-6 text-lg leading-relaxed text-muted [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-forest">
        <p>{t('NatureMedi is an educational wellness journal. We aim to help\n          readers better understand natural approaches, evidence, and the\n          questions they may wish to discuss with qualified healthcare\n          professionals.', 'NatureMedi একটি শিক্ষামূলক স্বাস্থ্য ও সুস্থতা জার্নাল। প্রাকৃতিক পদ্ধতি, গবেষণার প্রমাণ এবং স্বাস্থ্যকর্মীদের কাছে কী প্রশ্ন করা যায়, সেসব বুঝতে আমরা পাঠকদের সাহায্য করি।')}</p>
        <h2>{t('Evidence and transparency', 'প্রমাণ ও স্বচ্ছতা')}</h2>
        <p>{t('Claims about diseases and treatment should be supported by reliable\n          sources. We distinguish research findings from speculation and\n          traditional practice, and identify genuine professional reviewers when\n          one has reviewed an article.', 'রোগ ও চিকিৎসা সম্পর্কে দাবির পক্ষে নির্ভরযোগ্য সূত্র থাকা দরকার। আমরা গবেষণার ফলকে অনুমান ও প্রচলিত চর্চা থেকে আলাদা করি। কোনো বিশেষজ্ঞ লেখা পর্যালোচনা করলে তাঁর নাম উল্লেখ করি।')}</p>
        <h2>{t('Safety and limitations', 'নিরাপত্তা ও সীমাবদ্ধতা')}</h2>
        <p>{t('We do not promise cures or suggest replacing prescribed treatment with\n          a natural remedy. Natural ingredients may have risks or interactions.\n          Individual care decisions belong with a qualified healthcare\n          professional.', 'আমরা রোগ সারানোর প্রতিশ্রুতি দিই না বা নির্ধারিত চিকিৎসার বদলে প্রাকৃতিক প্রতিকার নিতে বলি না। প্রাকৃতিক উপাদানেরও ঝুঁকি থাকতে পারে এবং ওষুধের সঙ্গে প্রতিক্রিয়া হতে পারে। ব্যক্তিগত চিকিৎসার সিদ্ধান্তের জন্য যোগ্য স্বাস্থ্যকর্মীর সঙ্গে কথা বলুন।')}</p>
        <h2>{t('Corrections and updates', 'সংশোধন ও হালনাগাদ')}</h2>
        <p>{t('Articles display their publication and update dates. Editors should\n          correct inaccuracies and revisit health content as evidence changes.', 'লেখায় প্রকাশ ও হালনাগাদের তারিখ দেখানো হয়। সম্পাদকরা ভুল সংশোধন করেন এবং নতুন প্রমাণ পাওয়া গেলে স্বাস্থ্যবিষয়ক লেখা পুনরায় পর্যালোচনা করেন।')}</p>
      </div>
      <PageInformation
        title={t("What to check in an article", "লেখা পড়ার সময় যা যাচাই করবেন")}
        resource={{
          href: "https://www.nccih.nih.gov/health/know-science/finding-and-evaluating-online-resources",
          label: t("NCCIH guide to evaluating online health resources", "অনলাইন স্বাস্থ্যতথ্য যাচাইয়ের NCCIH নির্দেশিকা"),
        }}
      >
        <p>{t(
          "Start with the byline and publication date. If a reviewer is named, you can see who reviewed the piece. The date tells you when the article appeared, and an updated date tells you when the page changed. If the wording or underlying evidence matters to your question, open the cited material directly and check when it was published as well.",
          "লেখকের নাম ও প্রকাশের তারিখ দিয়ে শুরু করুন। পর্যালোচকের নাম থাকলে কে লেখাটি পড়ে দেখেছেন তা জানতে পারবেন। প্রকাশের তারিখ থেকে লেখা প্রথম কবে এসেছে বোঝা যায়, আর হালনাগাদের তারিখ জানায় পৃষ্ঠাটি কবে বদলেছে। প্রশ্নের উত্তরের জন্য নির্দিষ্ট ভাষা বা গবেষণার প্রমাণ জরুরি হলে উল্লেখ করা সূত্র খুলুন এবং সেই সূত্রের প্রকাশকালও দেখুন। দুটি তারিখ আলাদাভাবে লিখে রাখলে পরে কোন তথ্যটি আগে প্রকাশিত হয়েছে তা মনে থাকবে।",
        )}</p>
        <p>{t(
          "Compare the exact claim in the article with what the source describes. Ask who or what was studied, what outcome was measured, and whether the discussion acknowledges open questions. If the source describes traditional practice, look for wording that tells you how that context is being used in the article. Save the direct link when you want to revisit the original material.",
          "লেখার নির্দিষ্ট দাবির সঙ্গে মূল সূত্রে কী বলা হয়েছে তা মেলান। কাদের বা কী নিয়ে গবেষণা হয়েছে, কোন ফল মাপা হয়েছে এবং যে প্রশ্নগুলোর উত্তর পাওয়া যায়নি সেগুলোর কথা বলা হয়েছে কি না দেখুন। সূত্রে প্রচলিত চর্চার বিবরণ থাকলে লেখায় সেই অভিজ্ঞতাকে কীভাবে ব্যবহার করা হয়েছে তা বোঝার চেষ্টা করুন। মূল লেখা আবার পড়তে চাইলে সরাসরি লিংক রেখে দিন।",
        )}</p>
        <p>{t(
          "When you notice a possible error, write down the article title, the passage in question and the reference you used to check it. That record will help distinguish a typo from a disagreement about evidence or wording. If you share a passage, include the article link and enough surrounding context for the reader to understand the point the author was making.",
          "সম্ভাব্য ভুল চোখে পড়লে লেখার শিরোনাম, সংশ্লিষ্ট অনুচ্ছেদ ও যে সূত্র দিয়ে মিলিয়ে দেখেছেন তা লিখে রাখুন। এতে বানানের ভুল আর প্রমাণ বা ভাষা নিয়ে মতের পার্থক্য বোঝা যায়। কাউকে কোনো অংশ পাঠালে লেখার লিংক ও আশপাশের প্রয়োজনীয় প্রসঙ্গ দিন। যে বাক্যটি নিয়ে প্রশ্ন সেটি চিহ্নিত করলে পাঠকও পুরো বক্তব্যের মধ্যে তার অবস্থান খুঁজে পাবেন। নিচের নির্দেশিকায় অনলাইন সূত্র যাচাই করার আরও কয়েকটি প্রশ্ন পাওয়া যাবে।",
        )}</p>
      </PageInformation>
      <SharePage path="/editorial-policy" title={t("Editorial Policy", "সম্পাদকীয় নীতি")} />
    </article>
  );
}
