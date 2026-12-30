import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "border border-primary bg-primary text-primary-fg hover:border-primary-hover hover:bg-primary-hover",
  secondary:
    "border border-border bg-surface text-ink hover:bg-surface-muted",
  outline:
    "border border-border bg-transparent text-ink hover:border-primary hover:bg-primary-tint hover:text-primary",
  ghost:
    "border border-transparent bg-transparent text-ink-muted hover:bg-surface-muted hover:text-ink",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-11 min-w-11 px-3 py-2 text-sm",
  md: "min-h-11 px-4 py-2 text-[0.9375rem]",
  lg: "min-h-12 px-5 py-2.5 text-base",
};

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm font-sans font-semibold no-underline transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-55",
    variantStyles[variant],
    sizeStyles[size],
    className
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
