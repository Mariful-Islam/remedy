import Link from "next/link";
import { Logo } from "@/components/ui/logo";
export function Footer() {
  return (
    <footer className="mt-auto bg-forest-dark text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid gap-9 border-b border-white/15 pb-9 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Logo light />
            <p className="mt-4 max-w-sm leading-relaxed text-white/70">
              A thoughtful place to explore wellness, natural approaches and
              better questions about your health.
            </p>
          </div>
          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Explore</h2>
            <div className="grid gap-3 text-sm text-white/75">
              <Link href="/search">Article library</Link>
              <Link href="/editorial-policy">Editorial policy</Link>
              <Link href="/feed.xml">RSS feed</Link>
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">
              Important information
            </h2>
            <p className="text-sm leading-relaxed text-white/70">
              Content is educational and not a substitute for professional
              medical advice, diagnosis or treatment. Natural does not always
              mean safe.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 pt-6 text-sm text-white/60">
          <span>© {new Date().getFullYear()} Root &amp; Remedy</span>
          <Link href="/admin">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
