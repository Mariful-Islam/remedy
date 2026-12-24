export const inputStyle = "mt-1 block w-full rounded-xl border border-stone-200 bg-cream px-3 py-2.5 text-ink focus:outline-2 focus:outline-moss";

export function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block text-sm font-semibold text-forest">{label}{children}</label>;
}
