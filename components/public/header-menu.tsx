"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";

function activatesLink(event: MouseEvent<HTMLElement>) {
  return !event.defaultPrevented && event.button === 0 &&
    !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey &&
    event.target instanceof Element && Boolean(event.target.closest("a[href]"));
}

export function TopicMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    function dismissOutside(event: PointerEvent) {
      if (event.type === "pointermove" && event.pointerType !== "mouse") return;
      if (event.target instanceof Node && !wrapper.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointermove", dismissOutside);
    document.addEventListener("pointerdown", dismissOutside);
    return () => {
      document.removeEventListener("pointermove", dismissOutside);
      document.removeEventListener("pointerdown", dismissOutside);
    };
  }, [open]);

  return (
    <div
      ref={wrapper}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          trigger.current?.focus();
          setOpen(false);
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="flex h-[76px] items-center gap-1.5 transition-colors hover:text-moss"
        aria-expanded={open}
        aria-controls="desktop-topics"
        onClick={() => setOpen(!open)}
      >
        Explore topics <ChevronDown size={15} aria-hidden="true" />
      </button>
      <div
        id="desktop-topics"
        hidden={!open}
        className="absolute left-1/2 top-full z-50 w-[min(calc(100vw-2rem),72rem)] -translate-x-1/2 rounded-b-3xl border border-stone-200 bg-white p-5 shadow-xl xl:p-8"
        onClickCapture={(event) => { if (activatesLink(event)) setOpen(false); }}
      >
        {children}
      </div>
    </div>
  );
}

export function MobileMenu({ children }: { children: ReactNode }) {
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => drawer.current?.close(), [pathname]);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => { if (desktop.matches) drawer.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        aria-expanded={open}
        className="rounded-full border border-stone-200 p-2.5 text-forest"
        onClick={() => {
          drawer.current?.showModal();
          setOpen(true);
        }}
      >
        <Menu size={22} aria-hidden="true" />
      </button>
      <dialog
        id="mobile-menu"
        ref={drawer}
        aria-labelledby="mobile-menu-title"
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(90vw,24rem)] max-w-none overflow-y-auto overscroll-contain bg-cream p-5 text-ink shadow-2xl backdrop:bg-forest-dark/45"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right) drawer.current?.close();
        }}
      >
        <div className="mb-5 flex items-center justify-between">
          <p id="mobile-menu-title" className="font-semibold text-forest">Menu</p>
          <button type="button" aria-label="Close menu" className="rounded-full border border-stone-200 p-2.5 text-forest" onClick={() => drawer.current?.close()}>
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <nav
          aria-label="Mobile navigation"
          onClickCapture={(event) => { if (activatesLink(event)) drawer.current?.close(); }}
          onSubmit={() => drawer.current?.close()}
        >
          {children}
        </nav>
      </dialog>
    </div>
  );
}
