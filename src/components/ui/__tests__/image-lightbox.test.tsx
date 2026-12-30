import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import type { VisualPlate } from "@/contracts/skills";
import { PlateFrame } from "@/components/ui/plate-frame";

const samplePlate: VisualPlate = {
  id: "overview",
  plateNumber: "01",
  title: "Executive Overview: 4 Steps, 4 Packs & 3 Pillars",
  caption: "Re-themed architectural plate harmonized to limestone and malachite.",
  src: "/assets/generated/agensi-plate-overview.png",
  width: 2400,
  height: 1680,
  alt: "Executive Overview architecture diagram showing 4 steps, 4 packs, and 3 pillars",
};

describe("PlateFrame & ImageLightbox", () => {
  it("opens full-resolution dialog on click, toggles Fit/Full size, closes on Escape, and restores focus", async () => {
    const user = userEvent.setup();
    render(<PlateFrame plate={samplePlate} />);

    const inspectBtn = screen.getByRole("button", {
      name: /inspect plate 01/i,
    });
    inspectBtn.focus();
    await user.click(inspectBtn);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(document.body).toHaveClass("lightbox-open");

    const closeBtn = screen.getByRole("button", {
      name: /close full-resolution view/i,
    });
    expect(closeBtn.className).toContain("min-h-11");
    expect(closeBtn.className).toContain("min-w-11");

    const zoomBtn = screen.getByRole("button", { name: "Full size" });
    await user.click(zoomBtn);
    expect(
      screen.getByRole("button", { name: "Fit screen" })
    ).toHaveAttribute("aria-pressed", "true");

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body).not.toHaveClass("lightbox-open");
    expect(inspectBtn).toHaveFocus();
  });

  it("opens from the image trigger and closes on backdrop click with focus restoration", async () => {
    const user = userEvent.setup();
    render(<PlateFrame plate={samplePlate} />);

    const imageTrigger = screen.getByRole("button", {
      name: /open plate 01.*lightbox/i,
    });
    await user.click(imageTrigger);

    const dialog = screen.getByRole("dialog");
    fireEvent.click(dialog);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(imageTrigger).toHaveFocus();
  });
});
