"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { CheckIcon, CopyIcon } from "./icons";

export interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: "code" | "surface";
  className?: string;
}

export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  variant = "code",
  className,
}: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }

    try {
      if (
        typeof navigator === "undefined" ||
        !navigator.clipboard ||
        typeof navigator.clipboard.writeText !== "function"
      ) {
        throw new Error("Clipboard API unavailable");
      }

      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    timerRef.current = setTimeout(() => {
      setStatus("idle");
      timerRef.current = null;
    }, 2000);
  }

  const displayLabel =
    status === "copied"
      ? copiedLabel
      : status === "error"
        ? "Copy failed"
        : label;

  const liveAnnouncement =
    status === "copied"
      ? "Snippet copied to clipboard."
      : status === "error"
        ? "Could not copy automatically. Select the code and copy manually."
        : "";

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={
          status === "copied" ? `${copiedLabel} to clipboard` : `${label} snippet to clipboard`
        }
        className={cn(
          "inline-flex min-h-11 min-w-[5.75rem] cursor-pointer items-center justify-center gap-1.5 rounded-sm border px-3 py-1.5 font-sans text-[0.8125rem] font-semibold transition-colors duration-150",
          variant === "code"
            ? status === "copied"
              ? "border-code-copied-fg bg-code-copied-bg text-code-copied-fg"
              : status === "error"
                ? "border-danger bg-danger-bg text-danger"
                : "border-code-btn-border bg-code-btn-bg text-code-btn-text hover:border-code-copied-fg hover:bg-code-btn-hover"
            : status === "copied"
              ? "border-success bg-success-bg text-success"
              : status === "error"
                ? "border-danger bg-danger-bg text-danger"
                : "border-border bg-surface text-ink hover:bg-surface-muted",
          className
        )}
      >
        {status === "copied" ? <CheckIcon /> : <CopyIcon />}
        <span>{displayLabel}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {liveAnnouncement}
      </span>
    </>
  );
}
