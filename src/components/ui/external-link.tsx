import type { AnchorHTMLAttributes, ReactNode } from "react";
import { isSafeHttpsUrl } from "@/lib/site-config";
import { cn } from "@/lib/cn";
import { ArrowUpRightIcon } from "./icons";

export interface ExternalLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel" | "href"> {
  href: string;
  children: ReactNode;
  showIcon?: boolean;
}

export function ExternalLink({
  href,
  children,
  className,
  showIcon = false,
  ...props
}: ExternalLinkProps) {
  if (!isSafeHttpsUrl(href)) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 text-ink-muted",
          className
        )}
        aria-disabled="true"
      >
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex items-center gap-1.5", className)}
      {...props}
    >
      <span>{children}</span>
      {showIcon ? <ArrowUpRightIcon className="h-4 w-4" /> : null}
    </a>
  );
}
