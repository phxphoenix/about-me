import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SITE_STORAGE_KEY } from "@/contracts/site";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { SiteHeader } from "@/components/layout/site-header";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("ThemeToggle", () => {
  it("toggles data-theme and persists phxphoenix-theme in localStorage", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    const button = screen.getByRole("button", { name: /switch to dark theme/i });
    expect(button).toHaveAttribute("aria-pressed", "false");

    await user.click(button);

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(window.localStorage.getItem(SITE_STORAGE_KEY)).toBe("dark");
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(button).toHaveAccessibleName(/switch to light theme/i);

    await user.click(button);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(window.localStorage.getItem(SITE_STORAGE_KEY)).toBe("light");
  });
});

describe("SiteHeader & MobileNav", () => {
  it("renders all 4 navigation links with Home labeled correctly and opens/closes mobile drawer", async () => {
    const user = userEvent.setup();
    render(<SiteHeader />);

    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(
      screen.getByRole("link", { name: "Skills Portfolio" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "SDLC Engine" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Knowledge Base" })
    ).toBeInTheDocument();
    expect(screen.queryByText("Hero Hub")).not.toBeInTheDocument();

    const menuBtn = screen.getByRole("button", {
      name: /open navigation menu/i,
    });
    await user.click(menuBtn);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();

    const closeBtn = within(dialog).getByRole("button", {
      name: /close navigation menu/i,
    });
    const knowledgeLink = within(dialog).getByRole("link", {
      name: "Knowledge Base",
    });

    // Focus starts on Close button; Shift+Tab wraps to last focusable item inside dialog
    expect(closeBtn).toHaveFocus();
    await user.tab({ shift: true });
    expect(knowledgeLink).toHaveFocus();

    // Tab from last focusable item wraps back to Close button inside dialog
    await user.tab();
    expect(closeBtn).toHaveFocus();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(menuBtn).toHaveFocus();
  });
});
