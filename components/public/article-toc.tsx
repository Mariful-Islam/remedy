"use client";

import { useEffect, useRef, useState } from "react";

export function ArticleToc({ headings }: { headings: { id: string; label: string }[] }) {
  const [activeId, setActiveId] = useState(headings[0]?.id);
  const navRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = document.getElementById("article-content");
    const progress = progressRef.current;
    if (!content || !progress) return;

    const sections = headings.flatMap(({ id }) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    const header = document.querySelector("body header");
    let frame: number | undefined;

    function update() {
      frame = undefined;
      if (!content || !progress) return;

      const bounds = content.getBoundingClientRect();
      const readingTop = header?.getBoundingClientRect().bottom ?? 0;
      const distance = bounds.height - (window.innerHeight - readingTop);
      const fraction = distance > 0
        ? Math.min(1, Math.max(0, (readingTop - bounds.top) / distance))
        : Number(bounds.bottom <= window.innerHeight);
      progress.style.transform = `scaleX(${fraction})`;

      const first = sections[0];
      if (!first) return;
      const anchorOffset = parseFloat(getComputedStyle(first).scrollMarginTop);
      let current = first;
      for (const section of sections) {
        if (section.getBoundingClientRect().top > anchorOffset + 1) break;
        current = section;
      }
      setActiveId(current.id);
    }

    function scheduleUpdate() {
      frame ??= requestAnimationFrame(update);
    }

    update();
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(content);
    if (header) observer.observe(header);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [headings]);

  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector('[aria-current="location"]');
    if (!nav || !active) return;

    const navBounds = nav.getBoundingClientRect();
    const linkBounds = active.getBoundingClientRect();
    if (linkBounds.top < navBounds.top) {
      nav.scrollTop += linkBounds.top - navBounds.top - 8;
    } else if (linkBounds.bottom > navBounds.bottom) {
      nav.scrollTop += linkBounds.bottom - navBounds.bottom + 8;
    }
  }, [activeId]);

  return (
    <>
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-moss"
      />
      {headings.length > 0 && (
        <aside className="lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1 lg:h-fit">
          <nav ref={navRef} aria-label="On this page" className="max-h-[min(40dvh,20rem)] overflow-y-auto rounded-2xl border border-stone-200/80 bg-white/75 p-4 shadow-sm lg:max-h-[calc(100dvh-7rem)] lg:p-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-moss">In this article</p>
            <ol className="space-y-1.5 border-l border-stone-200">
              {headings.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={id === activeId ? "location" : undefined}
                    className="block break-words rounded-r-lg border-l-2 border-transparent py-1.5 pl-2.5 pr-2 text-sm leading-snug text-muted hover:bg-sage/50 hover:text-forest focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-moss aria-[current=location]:border-moss aria-[current=location]:bg-sage aria-[current=location]:font-semibold aria-[current=location]:text-forest"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
      )}
    </>
  );
}
