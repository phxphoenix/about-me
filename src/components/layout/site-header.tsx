"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNavItems, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/cn";
import { BrandMarkIcon } from "@/components/ui/icons";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg">
      <div className="mx-auto flex min-h-[4.5rem] w-full max-w-[74rem] items-center justify-between gap-4 px-5 md:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-semibold tracking-[-0.015em] text-ink no-underline"
        >
          <BrandMarkIcon />
          <span>{siteConfig.handle}</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {primaryNavItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center whitespace-nowrap rounded-sm px-3.5 py-2 text-[0.9375rem] font-medium no-underline transition-colors duration-150",
                  isActive
                    ? "bg-primary-tint font-semibold text-primary"
                    : "text-ink-muted hover:bg-surface-muted hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
