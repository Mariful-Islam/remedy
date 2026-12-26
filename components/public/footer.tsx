import { translator } from "@/lib/preferences";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
export async function Footer() {
  const t = await translator();
  return (
    <footer className="mt-auto bg-forest-dark text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid gap-9 border-b border-white/15 pb-9 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Logo light link={false} />
            <p className="mt-4 max-w-sm leading-relaxed text-white/70">{t('A thoughtful place to explore wellness, natural approaches and\n              better questions about your health.', 'সুস্থতা, প্রাকৃতিক পদ্ধতি ও স্বাস্থ্য নিয়ে গুরুত্বপূর্ণ প্রশ্ন জানার জায়গা।')}</p>
          </div>
          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">{t('Explore', 'দেখুন')}</h2>
            <div className="grid gap-3 text-sm text-white/75">
              <Link href="/search">{t('Article library', 'লেখার সংগ্রহ')}</Link>
              <Link href="/editorial-policy">{t('Editorial policy', 'সম্পাদকীয় নীতি')}</Link>
              <Link href="/feed.xml">{t('RSS feed', 'আরএসএস ফিড')}</Link>
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">{t('Important information', 'গুরুত্বপূর্ণ তথ্য')}</h2>
            <p className="text-sm leading-relaxed text-white/70">{t('Content is educational and not a substitute for professional\n              medical advice, diagnosis or treatment. Natural does not always\n              mean safe.', 'এই তথ্য শিক্ষামূলক। চিকিৎসা পরামর্শ, রোগ নির্ণয় বা চিকিৎসার বিকল্প হিসেবে এটি ব্যবহার করবেন না। প্রাকৃতিক উপাদানেও ঝুঁকি থাকতে পারে।')}</p>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 pt-6 text-sm text-white/60">
          <span>© {new Date().getFullYear()} NatureMedi</span>
          <Link href="/admin">{t('Admin', 'অ্যাডমিন')}</Link>
        </div>
      </div>
    </footer>
  );
}
