"use client";

import type { MouseEvent } from "react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNavItems } from "@/lib/site-config";
import { cn } from "@/lib/cn";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headingId = useId();
  const openBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const closeDrawer = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;

    const trigger = openBtnRef.current;
    document.body.classList.add("lightbox-open");
    closeBtnRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer();
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;

        const active = document.activeElement;
        if (!(active instanceof HTMLElement) || !panelRef.current.contains(active)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("lightbox-open");
      trigger?.focus();
    };
  }, [open, closeDrawer]);

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === backdropRef.current) {
      closeDrawer();
    }
  }

  return (
    <>
      <button
        ref={openBtnRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label="Open navigation menu"
        className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-sm border border-border bg-surface p-2 text-ink transition-colors duration-150 hover:bg-surface-muted lg:hidden"
      >
        <MenuIcon />
      </button>

      {open ? (
        <div
          ref={backdropRef}
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby={headingId}
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 flex justify-end bg-drawer-scrim lg:hidden"
        >
          <div
            ref={panelRef}
            className="flex h-full w-[min(20rem,88vw)] flex-col gap-4 border-l border-border bg-surface p-5"
          >
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <h2
                id={headingId}
                className="m-0 font-display text-xl font-semibold text-ink"
              >
                Navigation
              </h2>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-sm border border-border bg-surface p-2 text-ink transition-colors duration-150 hover:bg-surface-muted"
              >
                <CloseIcon />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              {primaryNavItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeDrawer}
                    className={cn(
                      "inline-flex min-h-11 w-full items-center rounded-sm px-3.5 py-2 text-base font-medium no-underline transition-colors duration-150",
                      isActive
                        ? "bg-primary-tint font-semibold text-primary"
                        : "text-ink-muted hover:bg-surface-muted hover:text-ink"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      ) : null}
    </>
  );
}
