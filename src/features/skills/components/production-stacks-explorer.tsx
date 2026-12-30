"use client";

import { useMemo, useRef, useState } from "react";
import type { ProductionStack, StackFilterCategory } from "@/contracts/skills";
import { STACK_FILTER_CATEGORIES } from "@/data/skills";
import { cn } from "@/lib/cn";
import { Button, Card, EmptyState, SearchInput } from "@/components/ui";
import { filterStacks } from "../lib/filter-stacks";

export interface ProductionStacksExplorerProps {
  stacks: readonly ProductionStack[];
}

export function ProductionStacksExplorer({
  stacks,
}: ProductionStacksExplorerProps) {
  const [activeCategory, setActiveCategory] =
    useState<StackFilterCategory>("All");
  const [query, setQuery] = useState("");
  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  const visibleStacks = useMemo(
    () => filterStacks(stacks, activeCategory, query),
    [stacks, activeCategory, query]
  );

  const indexMap = useMemo(() => {
    const map = new Map<string, string>();
    stacks.forEach((stack, idx) => {
      map.set(stack.id, String(idx + 1).padStart(2, "0"));
    });
    return map;
  }, [stacks]);

  function handleReset() {
    setActiveCategory("All");
    setQuery("");
    searchWrapRef.current?.querySelector("input")?.focus();
  }

  return (
    <section
      aria-labelledby="stacks-heading"
      className="mt-14 border-t border-border-subtle pt-10"
    >
      <p className="m-0 mb-1.5 font-mono text-xs font-semibold tracking-[0.08em] text-accent-vein uppercase">
        Inside Pack 04 · Auto-Detecting
      </p>
      <h2
        id="stacks-heading"
        className="m-0 mb-1.5 font-display text-[clamp(1.5rem,2.5vw,2.0625rem)] leading-[1.18] font-medium tracking-[-0.02em] text-ink"
      >
        10 Production Tech Stacks
      </h2>
      <p className="m-0 max-w-[62ch] text-ink-muted">
        Filter by discipline or search by keyword to inspect every stack
        playbook bundled in <em>Production Stack Playbooks ($5)</em>.
      </p>

      <div className="mt-5 mb-4 grid gap-4 lg:grid-cols-[1fr_21rem] lg:items-center">
        <div
          role="group"
          aria-label="Filter stacks by category"
          className="flex flex-wrap gap-2"
        >
          {STACK_FILTER_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "min-h-11 cursor-pointer rounded-sm border px-3.5 py-2 font-sans text-[0.9375rem] transition-colors duration-150",
                  isActive
                    ? "border-primary bg-primary font-semibold text-primary-fg"
                    : "border-border bg-surface font-medium text-ink hover:bg-surface-muted"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div ref={searchWrapRef}>
          <label htmlFor="stacks-search" className="sr-only">
            Search production tech stacks
          </label>
          <SearchInput
            id="stacks-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search stacks (e.g. postgres, fastapi, mcp)"
          />
        </div>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="m-0 mb-4 text-sm text-ink-muted tabular-nums"
      >
        Showing {visibleStacks.length} of {stacks.length} production stacks
      </p>

      {visibleStacks.length === 0 ? (
        <EmptyState
          title="No tech stacks match that filter"
          description={
            <>
              Try a keyword such as{" "}
              <code className="rounded-sm bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
                postgres
              </code>
              ,{" "}
              <code className="rounded-sm bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
                fastapi
              </code>
              ,{" "}
              <code className="rounded-sm bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
                mcp
              </code>
              , or{" "}
              <code className="rounded-sm bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
                docker
              </code>
              , or clear the filters to browse all {stacks.length} production
              stacks.
            </>
          }
          action={
            <Button variant="primary" size="md" onClick={handleReset}>
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
          {visibleStacks.map((stack) => (
            <Card key={stack.id} className="flex flex-col gap-2.5 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                  Stack {indexMap.get(stack.id)}
                </span>
                <span className="text-xs font-semibold tracking-[0.04em] text-accent-vein uppercase">
                  {stack.category}
                </span>
              </div>

              <h3 className="m-0 font-display text-[1.1875rem] leading-snug font-semibold text-ink">
                {stack.name}
              </h3>

              <p className="m-0 flex-1 text-[0.9375rem] leading-relaxed text-ink-muted">
                {stack.shortSummary}
              </p>

              <div className="flex flex-wrap gap-1.5 border-t border-border-subtle pt-3">
                {stack.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm bg-surface-muted px-2 py-0.5 font-mono text-xs text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
