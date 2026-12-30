"use client";

import type { KeyboardEvent } from "react";
import { useRef } from "react";
import { cn } from "@/lib/cn";

export interface TabOption<T extends string> {
  id: T;
  label: string;
  count?: number;
}

export interface TabsProps<T extends string> {
  items: readonly TabOption<T>[];
  activeId: T;
  onSelect: (id: T) => void;
  ariaLabel: string;
  variant?: "pill" | "underline" | "segmented";
  idPrefix?: string;
  className?: string;
}

export function Tabs<T extends string>({
  items,
  activeId,
  onSelect,
  ariaLabel,
  variant = "underline",
  idPrefix = "tab",
  className,
}: TabsProps<T>) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (items.length === 0) return;

    let targetIndex: number | null = null;
    if (event.key === "ArrowRight") {
      targetIndex = (index + 1) % items.length;
    } else if (event.key === "ArrowLeft") {
      targetIndex = (index - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = items.length - 1;
    }

    if (targetIndex === null) return;
    event.preventDefault();
    const nextItem = items[targetIndex];
    if (!nextItem) return;
    onSelect(nextItem.id);
    refs.current[targetIndex]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        variant === "underline"
          ? "flex flex-wrap gap-1 border-b border-border-subtle"
          : variant === "segmented"
            ? "inline-flex flex-wrap gap-1 rounded-md border border-border-subtle bg-surface-muted p-1"
            : "flex flex-wrap gap-2",
        className
      )}
    >
      {items.map((item, index) => {
        const isSelected = item.id === activeId;
        return (
          <button
            key={item.id}
            ref={(el) => {
              refs.current[index] = el;
            }}
            id={`${idPrefix}-${item.id}`}
            type="button"
            role="tab"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(item.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              "inline-flex min-h-11 cursor-pointer items-center gap-2 font-sans text-[0.9375rem] transition-colors duration-150",
              variant === "underline"
                ? cn(
                    "-mb-px border-b-2 px-3.5 py-2.5 font-medium",
                    isSelected
                      ? "border-primary font-semibold text-primary"
                      : "border-transparent text-ink-muted hover:border-border hover:text-ink"
                  )
                : variant === "segmented"
                  ? cn(
                      "rounded-sm border px-3.5 py-2 font-medium",
                      isSelected
                        ? "border-border-subtle bg-surface font-semibold text-primary editorial-shadow-sm"
                        : "border-transparent text-ink-muted hover:text-ink"
                    )
                  : cn(
                      "rounded-sm border px-4 py-2 font-semibold",
                      isSelected
                        ? "border-primary bg-primary text-primary-fg"
                        : "border-border bg-surface text-ink hover:border-primary hover:bg-primary-tint hover:text-primary"
                    )
            )}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" ? (
              <span
                className={cn(
                  "rounded-sm px-1.5 py-0.5 font-mono text-xs tabular-nums",
                  variant === "pill" && isSelected
                    ? "bg-primary-fg/20 text-primary-fg"
                    : variant === "segmented" && !isSelected
                      ? "bg-surface text-ink-muted"
                      : "bg-surface-muted text-ink-muted"
                )}
              >
                {item.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
