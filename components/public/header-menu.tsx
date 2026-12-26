
"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";

function isLinkClick(event: MouseEvent<HTMLElement>) {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.shiftKey &&
    event.target instanceof Element &&
    Boolean(event.target.closest("a[href]"))
  );
}

/* ---------------------------------------
   DESKTOP MEGA MENU
--------------------------------------- */

export function TopicMenu({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const [open, setOpen] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const pathname = usePathname();
  const menuId = useId();

  const cancelClose = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const closeMenu = useCallback(() => {
    cancelClose();
    setOpen(false);
  }, [cancelClose]);

  const delayClose = useCallback(() => {
    cancelClose();

    timerRef.current = setTimeout(() => {
      setOpen(false);
    }, 180);
  }, [cancelClose]);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  useEffect(() => {
    return () => cancelClose();
  }, [cancelClose]);

  useEffect(() => {
    if (!open) return;

    function handleOutside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        closeMenu();
      }
    }

    document.addEventListener("pointerdown", handleOutside);

    return () =>
      document.removeEventListener(
        "pointerdown",
        handleOutside
      );
  }, [open, closeMenu]);

  return (
    <div
      ref={rootRef}
      className="flex h-full items-center"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          cancelClose();
          setOpen(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") {
          delayClose();
        }
      }}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          delayClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          closeMenu();
          triggerRef.current?.focus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        className="
          inline-flex h-full items-center gap-1.5
          whitespace-nowrap
          bg-transparent p-0
          text-sm font-semibold text-ink
          transition-colors duration-150
          hover:text-moss
          focus-visible:rounded-sm
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-forest
        "
        onClick={() => {
          cancelClose();
          setOpen((prev) => !prev);
        }}
      >
        <span>{label}</span>

        <ChevronDown
          size={14}
          strokeWidth={1.8}
          aria-hidden="true"
          className={`
            transition-transform duration-200
            ${open ? "rotate-180" : ""}
          `}
        />
      </button>

      {open && (
        <div
          id={menuId}
          className="
            fixed left-1/2 top-[76px] z-50
            w-[min(calc(100vw-2rem),960px)]
            -translate-x-1/2
            rounded-b-2xl
            border border-t-0 border-stone-200/80
            bg-white
            shadow-[0_18px_38px_rgba(20,45,35,0.10)]
          "
          onPointerEnter={cancelClose}
          onClickCapture={(event) => {
            if (isLinkClick(event)) {
              closeMenu();
            }
          }}
        >
          <div
            className="
              grid max-h-[min(70dvh,560px)]
              grid-cols-3
              items-start
              gap-x-9 gap-y-5
              overflow-y-auto
              overscroll-contain
              px-8 py-7
              xl:grid-cols-4
              xl:gap-x-12
            "
          >
            {children}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------
   MOBILE DRAWER
--------------------------------------- */

export function MobileMenu({
  children,
  labels,
}: {
  children: ReactNode;
  labels: {
    menu: string;
    close: string;
  };
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const dialogId = useId();
  const titleId = useId();

  const closeMenu = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px)"
    );

    const onChange = () => {
      if (media.matches) closeMenu();
    };

    media.addEventListener("change", onChange);

    return () => {
      media.removeEventListener("change", onChange);
    };
  }, [closeMenu]);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-label={labels.menu}
        aria-expanded={open}
        aria-controls={dialogId}
        aria-haspopup="dialog"
        className="
          flex h-11 w-11 items-center justify-center
          rounded-lg text-forest
          transition-colors
          hover:bg-sage/50
          focus-visible:outline-2
          focus-visible:outline-forest
        "
        onClick={() => {
          if (!dialogRef.current?.open) {
            dialogRef.current?.showModal();
            setOpen(true);
          }
        }}
      >
        <Menu size={23} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        className="
          fixed inset-y-0 right-0 left-auto
          m-0 h-dvh max-h-dvh
          w-[min(90vw,400px)] max-w-none
          overflow-y-auto
          overscroll-contain
          border-0 bg-cream p-0
          text-ink shadow-2xl
          backdrop:bg-forest-dark/45
        "
        onClose={() => {
          setOpen(false);
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) {
            return;
          }

          const rect =
            event.currentTarget.getBoundingClientRect();

          if (
            event.clientX < rect.left ||
            event.clientX > rect.right
          ) {
            closeMenu();
          }
        }}
      >
        <div className="flex min-h-dvh flex-col">
          <div
            className="
              sticky top-0 z-10
              flex items-center justify-between
              border-b border-stone-200
              bg-cream px-5 py-4
            "
          >
            <p
              id={titleId}
              className="text-lg font-semibold text-forest"
            >
              {labels.menu}
            </p>

            <button
              type="button"
              aria-label={labels.close}
              className="
                flex h-11 w-11
                items-center justify-center
                rounded-lg
                text-forest hover:bg-sage/50
              "
              onClick={closeMenu}
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label={labels.menu}
            className="flex-1 px-5 py-5"
            onClickCapture={(event) => {
              if (isLinkClick(event)) {
                closeMenu();
              }
            }}
          >
            {open && children}
          </nav>
        </div>
      </dialog>
    </div>
  );
}

/* ---------------------------------------
   CATEGORY ITEM
--------------------------------------- */

export function CategoryBranch({
  name,
  href,
  expandLabel,
  children,
}: {
  name: string;
  href: string;
  expandLabel: string;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);

  const pathname = usePathname();
  const submenuId = useId();

  useEffect(() => {
    setExpanded(false);
  }, [pathname]);

  const hasChildren = Boolean(children);

  return (
    <div className="min-w-0">
      <div
        className="
          flex min-h-10
          items-center gap-1
        "
      >
        <Link
          href={href}
          prefetch={false}
          className="
            min-w-0 flex-1
            py-2 text-sm font-medium
            leading-5 text-ink
            transition-colors duration-150
            hover:text-moss
            focus-visible:rounded-sm
            focus-visible:outline-2
            focus-visible:outline-forest
          "
        >
          {name}
        </Link>

        {hasChildren && (
          <button
            type="button"
            aria-label={`${expandLabel}: ${name}`}
            aria-expanded={expanded}
            aria-controls={submenuId}
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-md
              text-muted
              transition-colors
              hover:text-moss
              focus-visible:outline-2
              focus-visible:outline-forest
            "
            onClick={() => setExpanded((prev) => !prev)}
          >
            <ChevronDown
              size={15}
              aria-hidden="true"
              className={`
                transition-transform duration-200
                ${expanded ? "rotate-180" : ""}
              `}
            />
          </button>
        )}
      </div>

      {hasChildren && (
        <div
          id={submenuId}
          hidden={!expanded}
          className="
            ml-1 mt-1
            space-y-1
            border-l border-stone-200
            pl-3
          "
        >
          {children}
        </div>
      )}
    </div>
  );
}
