export const cls = (...classes: (string | undefined | false | null)[]) =>
  classes.filter(Boolean).join(" ");
export const inputClass =
  "w-full min-h-11 rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-stone-400 outline-none focus:border-moss focus:ring-2 focus:ring-sage disabled:opacity-60";
export const panelClass =
  "rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6";
export const primaryLink =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white hover:bg-forest-dark transition";
