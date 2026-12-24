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
      <h1 className="font-serif text-4xl font-bold text-forest sm:text-5xl">{t('Our editorial approach', 'আমাদের সম্পাদকীয় পদ্ধতি')}</h1>
      <div className="mt-8 space-y-6 text-lg leading-relaxed text-muted [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-forest">
        <p>{t('NatureMedi is an educational wellness journal. We aim to help\n          readers better understand natural approaches, evidence, and the\n          questions they may wish to discuss with qualified healthcare\n          professionals.', 'NatureMedi একটি শিক্ষামূলক স্বাস্থ্য ও সুস্থতা জার্নাল। প্রাকৃতিক পদ্ধতি, গবেষণার প্রমাণ এবং স্বাস্থ্যকর্মীদের কাছে কী প্রশ্ন করা যায়, সেসব বুঝতে আমরা পাঠকদের সাহায্য করি।')}</p>
        <h2>{t('Evidence and transparency', 'প্রমাণ ও স্বচ্ছতা')}</h2>
        <p>{t('Claims about diseases and treatment should be supported by reliable\n          sources. We distinguish research findings from speculation and\n          traditional practice, and identify genuine professional reviewers when\n          one has reviewed an article.', 'রোগ ও চিকিৎসা সম্পর্কে দাবির পক্ষে নির্ভরযোগ্য সূত্র থাকা দরকার। আমরা গবেষণার ফলকে অনুমান ও প্রচলিত চর্চা থেকে আলাদা করি। কোনো বিশেষজ্ঞ লেখা পর্যালোচনা করলে তাঁর নাম উল্লেখ করি।')}</p>
        <h2>{t('Safety and limitations', 'নিরাপত্তা ও সীমাবদ্ধতা')}</h2>
        <p>{t('We do not promise cures or suggest replacing prescribed treatment with\n          a natural remedy. Natural ingredients may have risks or interactions.\n          Individual care decisions belong with a qualified healthcare\n          professional.', 'আমরা রোগ সারানোর প্রতিশ্রুতি দিই না বা নির্ধারিত চিকিৎসার বদলে প্রাকৃতিক প্রতিকার নিতে বলি না। প্রাকৃতিক উপাদানেরও ঝুঁকি থাকতে পারে এবং ওষুধের সঙ্গে প্রতিক্রিয়া হতে পারে। ব্যক্তিগত চিকিৎসার সিদ্ধান্তের জন্য যোগ্য স্বাস্থ্যকর্মীর সঙ্গে কথা বলুন।')}</p>
        <h2>{t('Corrections and updates', 'সংশোধন ও হালনাগাদ')}</h2>
        <p>{t('Articles display their publication and update dates. Editors should\n          correct inaccuracies and revisit health content as evidence changes.', 'লেখায় প্রকাশ ও হালনাগাদের তারিখ দেখানো হয়। সম্পাদকরা ভুল সংশোধন করেন এবং নতুন প্রমাণ পাওয়া গেলে স্বাস্থ্যবিষয়ক লেখা পুনরায় পর্যালোচনা করেন।')}</p>
      </div>
    </article>
  );
}
