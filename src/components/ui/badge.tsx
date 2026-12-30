import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant =
  | "neutral"
  | "primary"
  | "accent"
  | "success"
  | "warning"
  | "danger";

const badgeStyles: Record<BadgeVariant, string> = {
  neutral:
    "border border-border-subtle bg-surface-muted text-ink-muted",
  primary:
    "border border-primary/25 bg-primary-tint text-primary",
  accent:
    "border border-accent-vein/25 bg-warning-bg text-accent-vein",
  success:
    "border border-success/25 bg-success-bg text-success",
  warning:
    "border border-warning/25 bg-warning-bg text-warning",
  danger:
    "border border-danger/25 bg-danger-bg text-danger",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "neutral",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums",
        badgeStyles[variant],
        className
      )}
      {...props}
    />
  );
}
