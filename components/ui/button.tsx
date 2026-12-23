import { cls } from "./styles";
export function Button({
  children,
  className,
  variant = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
}) {
  return (
    <button
      className={cls(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss disabled:opacity-50 disabled:cursor-not-allowed",
        variant === "primary"
          ? "bg-forest text-white hover:bg-forest-dark"
          : variant === "danger"
            ? "bg-red-50 text-red-700 hover:bg-red-100"
            : "border border-stone-200 bg-white hover:bg-stone-50",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
