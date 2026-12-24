import { translator } from "@/lib/preferences";
import Link from "next/link";
export default async function NotFound() {
  const t = await translator();
  return (
    <main className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="font-serif text-4xl font-bold text-forest">
        {t("This page could not be found.", "পৃষ্ঠা খুঁজে পাওয়া যায়নি।")}
      </h1>
      <p className="mt-4 text-muted">
        {t("The page may have moved or may be unpublished.", "পৃষ্ঠাটি সরানো হয়ে থাকতে পারে বা এখনও প্রকাশিত হয়নি।")}
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-xl bg-forest px-5 py-3 text-white"
      >
        {t("Return home", "প্রচ্ছদে ফিরুন")}
      </Link>
    </main>
  );
}
