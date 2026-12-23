import Link from "next/link";
export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="font-serif text-4xl font-bold text-forest">
        This page could not be found.
      </h1>
      <p className="mt-4 text-muted">
        The article may have moved or not been published yet.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-xl bg-forest px-5 py-3 text-white"
      >
        Return home
      </Link>
    </main>
  );
}
