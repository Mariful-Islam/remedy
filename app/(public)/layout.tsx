import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { translator } from "@/lib/preferences";
import { connection } from "next/server";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  const t = await translator();
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        {t("Skip to content", "মূল বিষয়বস্তুতে যান")}
      </a>
      <Header />
      <main id="main-content" className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
