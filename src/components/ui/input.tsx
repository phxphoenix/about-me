import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { SearchIcon } from "./icons";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, type = "text", ...props }: InputProps) {
  return (
    <input
      type={type}
      className={cn(
        "min-h-12 w-full rounded-sm border border-border bg-surface px-4 py-2.5 font-sans text-base text-ink placeholder:text-ink-muted",
        className
      )}
      {...props}
    />
  );
}

export interface SearchInputProps extends InputProps {
  wrapperClassName?: string;
}

export function SearchInput({
  className,
  wrapperClassName,
  ...props
}: SearchInputProps) {
  return (
    <div className={cn("relative w-full", wrapperClassName)}>
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-muted" />
      <Input
        type="search"
        autoComplete="off"
        className={cn("pl-10", className)}
        {...props}
      />
    </div>
  );
}
