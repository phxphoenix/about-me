import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface EmptyStateProps {
  title: string;
  description: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "rounded-md border border-dashed border-border bg-surface px-6 py-12 text-center",
        className
      )}
    >
      <h3 className="m-0 mb-2 font-display text-2xl font-semibold text-ink">
        {title}
      </h3>
      <p className="mx-auto mb-5 max-w-lg text-[0.9375rem] text-ink-muted">
        {description}
      </p>
      {action ? <div className="flex justify-center">{action}</div> : null}
    </div>
  );
}
