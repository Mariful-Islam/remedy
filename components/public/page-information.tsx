import { useId, type ReactNode } from "react";

export function PageInformation({ title, children, resource }: {
  title: string;
  children: ReactNode;
  resource?: { href: string; label: string };
}) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="mt-10 rounded-3xl border border-stone-200 bg-white px-6 py-7 sm:p-9">
      <h2 id={headingId} className="font-serif text-2xl font-bold text-forest sm:text-3xl">{title}</h2>
      <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-muted">
        {children}
        {resource && <p><a className="font-semibold text-moss underline underline-offset-4" href={resource.href}>{resource.label}</a></p>}
      </div>
    </section>
  );
}
