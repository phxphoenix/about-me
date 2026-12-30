import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type CardVariant = "default" | "muted" | "featured" | "free";

const cardStyles: Record<CardVariant, string> = {
  default:
    "border border-border-subtle bg-surface editorial-shadow-sm",
  muted:
    "border border-border-subtle bg-surface-muted",
  featured:
    "border-2 border-primary bg-surface editorial-shadow-md",
  free:
    "border border-success/40 bg-surface editorial-shadow-sm",
};

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

export function Card({
  variant = "default",
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn("rounded-md p-5 md:p-6", cardStyles[variant], className)}
      {...props}
    />
  );
}
