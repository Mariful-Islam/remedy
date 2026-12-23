import { getAdmin } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Logo } from "@/components/ui/logo";
import { LoginForm } from "@/components/admin/login-form";
export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin");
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
            A thoughtful space for health publishing.
          </p>
        </div>
      </div>
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <Logo />
          <h1 className="mt-9 font-serif text-3xl font-bold text-forest">
            Welcome back
          </h1>
          <p className="mt-2 text-muted">Sign in to manage your journal.</p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
