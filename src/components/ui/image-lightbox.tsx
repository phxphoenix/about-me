"use client";

import type { MouseEvent, RefObject } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";
import { CloseIcon } from "./icons";

export interface ImageLightboxProps {
  open: boolean;
  onClose: () => void;
  title: string;
  kicker?: string;
  caption?: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  triggerRef?: RefObject<HTMLElement | null>;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface LightboxDialogContentProps extends Omit<ImageLightboxProps, "open"> {
  initialFocusEl?: HTMLElement | null;
}

function LightboxDialogContent({
  onClose,
  title,
  kicker,
  caption,
  src,
  width,
  height,
  alt,
  triggerRef,
}: LightboxDialogContentProps) {
  const titleId = useId();
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [actualSize, setActualSize] = useState(false);

  useEffect(() => {
    const returnTarget =
      triggerRef?.current ??
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);
    document.body.classList.add("lightbox-open");
    closeBtnRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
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

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("lightbox-open");
      if (returnTarget && typeof returnTarget.focus === "function") {
        returnTarget.focus();
      }
    };
  }, [onClose, triggerRef]);

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === backdropRef.current) {
      onClose();
    }
  }

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[70] flex flex-col bg-lightbox-backdrop p-3 md:p-5"
    >
      <div
        ref={panelRef}
        className="mx-auto flex max-h-full w-full max-w-[96rem] flex-col overflow-hidden rounded-lg border border-lightbox-border bg-lightbox-surface"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-lightbox-border px-4 py-3 text-lightbox-text">
          <div className="min-w-0">
            {kicker ? (
              <span className="block font-mono text-xs font-semibold tracking-[0.06em] text-lightbox-kicker uppercase">
                {kicker}
              </span>
            ) : null}
            <h2
              id={titleId}
              className="m-0 font-display text-lg font-semibold text-lightbox-text"
            >
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-pressed={actualSize}
              onClick={() => setActualSize((prev) => !prev)}
              className="lightbox-focus inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-sm border border-lightbox-btn-border bg-lightbox-btn-bg px-3.5 py-2 font-sans text-sm font-semibold text-lightbox-text transition-colors duration-150 hover:bg-lightbox-btn-hover"
            >
              {actualSize ? "Fit screen" : "Full size"}
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close full-resolution view"
              className="lightbox-focus inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-lightbox-btn-border bg-lightbox-btn-bg px-3.5 py-2 font-sans text-sm font-semibold text-lightbox-text transition-colors duration-150 hover:bg-lightbox-btn-hover"
            >
              <CloseIcon />
              <span>Close</span>
            </button>
          </div>
        </div>

        <div className="max-h-[calc(100dvh-8.5rem)] overflow-auto bg-lightbox-stage p-4 text-center">
          <img
            src={src}
            width={width}
            height={height}
            alt={alt}
            className={cn(
              "inline-block h-auto rounded-sm border border-lightbox-border bg-plate-mat",
              actualSize ? "w-[min(150rem,2400px)] max-w-none" : "w-auto max-w-full"
            )}
          />
        </div>

        {caption ? (
          <p className="m-0 border-t border-lightbox-border px-4 py-2.5 text-[0.8125rem] text-lightbox-muted">
            {caption}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function ImageLightbox({ open, ...props }: ImageLightboxProps) {
  if (!open || typeof document === "undefined") {
    return null;
  }

  return createPortal(<LightboxDialogContent {...props} />, document.body);
}
