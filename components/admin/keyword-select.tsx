"use client";
import { useState } from "react";
import { Plus, X, Check, ChevronDown } from "lucide-react";
export function KeywordSelect({
  available,
  selected,
  onChange,
}: {
  available: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const term = query.trim();
  const matches = available
    .filter((k) => k.toLowerCase().includes(term.toLowerCase()))
    .slice(0, 30);
  const add = (name: string) => {
    if (
      name.length <= 80 &&
      selected.length < 30 &&
      !selected.some((s) => s.toLowerCase() === name.toLowerCase())
    )
      onChange([...selected, name]);
    setQuery("");
  };
  return (
    <div className="relative">
      <div className="flex min-h-12 flex-wrap items-center gap-2 rounded-xl border border-stone-200 bg-white p-2.5">
        {selected.map((k) => (
          <span
            key={k}
            className="inline-flex max-w-full items-center gap-1 rounded-lg bg-sage px-2 py-1 text-xs font-semibold text-forest"
          >
            <span className="truncate">{k}</span>
            <button
              type="button"
              aria-label={"Remove " + k}
              onClick={() => onChange(selected.filter((s) => s !== k))}
            >
              <X size={14} />
            </button>
          </span>
        ))}
        <input
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && term) {
              e.preventDefault();
              add(term);
            }
            if (e.key === "Escape") setOpen(false);
          }}
          aria-label="Find or create keywords"
          placeholder="Search or create…"
          className="min-w-28 flex-1 bg-transparent px-1 py-1.5 text-sm outline-none"
          maxLength={80}
        />
        <button
          type="button"
          aria-label="Toggle keyword options"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <ChevronDown size={17} className="disclosure-arrow" />
        </button>
      </div>
      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-10 cursor-default"
            aria-label="Close keyword options"
            onClick={() => setOpen(false)}
          />
          <div className="popover-enter absolute z-20 mt-1 w-full rounded-xl border border-stone-200 bg-white p-2 shadow-xl">
            <div className="max-h-52 overflow-auto">
              {matches.map((k) => {
                const active = selected.some(
                  (s) => s.toLowerCase() === k.toLowerCase(),
                );
                return (
                  <button
                    type="button"
                    key={k}
                    onClick={() =>
                      active
                        ? onChange(
                            selected.filter(
                              (s) => s.toLowerCase() !== k.toLowerCase(),
                            ),
                          )
                        : add(k)
                    }
                    className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-sage"
                  >
                    {k}
                    {active && <Check size={16} className="text-moss" />}
                  </button>
                );
              })}
              {term &&
                !available.some(
                  (k) => k.toLowerCase() === term.toLowerCase(),
                ) && (
                  <button
                    type="button"
                    onClick={() => add(term)}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold text-moss hover:bg-sage"
                  >
                    <Plus size={16} />
                    Create “{term}”
                  </button>
                )}
              {!matches.length && !term && (
                <p className="p-3 text-sm text-muted">Type a new keyword.</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-1 w-full border-t border-stone-100 pt-2 text-xs text-muted"
            >
              Done
            </button>
          </div>
        </>
      )}
    </div>
  );
}
