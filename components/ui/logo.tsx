import Link from "next/link";
import { PiPlantFill } from "react-icons/pi";
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={
        "inline-flex items-center gap-1.5 sm:gap-2.5 " +
        (light ? "text-white" : "text-forest")
      }
      aria-label="NatureMedi home"
    >
      <span
        className={
          "flex size-8 shrink-0 sm:size-10 items-center justify-center rounded-full " +
          (light ? "bg-white/10" : "bg-sage")
        }
      >
        <PiPlantFill className="size-5 sm:size-6" />
      </span>
      <span className="font-serif text-lg font-bold tracking-tight sm:text-2xl">
        NatureMedi
        <span className={light ? "text-lime-300" : "text-moss"}>.</span>
      </span>
    </Link>
  );
}
