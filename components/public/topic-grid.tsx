import Link from "next/link";
import { Leaf, HeartPulse, Moon, Sprout, Apple, BookOpen } from "lucide-react";
import { pathPart } from "@/lib/site";
const icons = [Leaf, HeartPulse, Moon, Sprout, Apple, BookOpen];
export function TopicGrid({
  categories,
}: {
  categories: { id: string; name: string; slug: string; description: string }[];
}) {
  if (!categories.length) return null;
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {categories.map((c, i) => {
        const Icon = icons[i % icons.length];
        return (
          <Link
            key={c.id}
            href={"/category/" + pathPart(c.slug)}
            className="group flex min-h-[124px] flex-col items-start justify-center gap-3 rounded-2xl border border-stone-200 bg-white p-4 transition hover:border-moss hover:bg-sage sm:p-5"
          >
            <span className="rounded-xl bg-sage p-2.5 text-moss group-hover:bg-white">
              <Icon size={22} />
            </span>
            <span className="text-sm font-semibold leading-snug text-forest">
              {c.name}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
