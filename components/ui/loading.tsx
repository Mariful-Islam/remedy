import { LoaderCircle } from "lucide-react";
import { translator } from "@/lib/preferences";

export async function Loading({ admin = false }: { admin?: boolean }) {
  const t = await translator();
  return <section aria-busy="true" className="mx-auto w-full max-w-7xl px-5 py-12">
    <div role="status" className="mb-6 flex items-center gap-2 text-sm text-muted">
      <LoaderCircle size={18} className="motion-safe:animate-spin" aria-hidden /> {t("Loading…", "লোড হচ্ছে…")}
    </div>
    <div aria-hidden className="space-y-5 motion-safe:animate-pulse">
      <div className="h-10 w-2/5 rounded-xl bg-sage" />
      <div className={`grid gap-4 ${admin ? "" : "sm:grid-cols-3"}`}>
        {[0, 1, 2].map((item) => <div key={item} className={`rounded-2xl border border-stone-200 bg-white p-5 ${admin ? "" : "min-h-44"}`}>
          <div className="mb-3 h-5 w-2/3 rounded bg-sage" />
          <div className="h-3 w-4/5 rounded bg-sage" />
        </div>)}
      </div>
    </div>
  </section>;
}
