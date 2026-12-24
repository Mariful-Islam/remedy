import { preferences, translator } from "@/lib/preferences";
import { Preferences } from "@/components/ui/preferences";
import { getAdmin } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Logo } from "@/components/ui/logo";
import { LoginForm } from "@/components/admin/login-form";
export default async function LoginPage() {
  const [admin, settings, t] = await Promise.all([getAdmin(), preferences(), translator()]);
  if (admin) redirect("/admin");
  return (
    <main className="grid min-h-screen bg-cream lg:grid-cols-[1fr_1fr]">
      <div className="hidden relative lg:block">
        <img
          src="/images/wellness-hero.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-forest-dark/40" />
        <div className="absolute bottom-12 left-12 max-w-md text-white">
          <Logo light />
          <p className="mt-5 font-serif text-4xl font-bold leading-tight">
            {t("A thoughtful space for health publishing.", "স্বাস্থ্যবিষয়ক লেখা প্রকাশের জায়গা।")}
          </p>
        </div>
      </div>
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="route-enter w-full max-w-sm">
          <div className="flex items-center justify-between gap-2"><Logo /><Preferences {...settings} /></div>
          <h1 className="mt-9 font-serif text-3xl font-bold text-forest">
            {t("Welcome back", "স্বাগতম")}
          </h1>
          <p className="mt-2 text-muted">{t("Sign in to manage your journal.", "জার্নাল পরিচালনা করতে প্রবেশ করুন।")}</p>
          <LoginForm lang={settings.lang} />
        </div>
      </div>
    </main>
  );
}
