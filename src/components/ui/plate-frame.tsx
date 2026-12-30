"use client";

import { useRef, useState } from "react";
import type { VisualPlate } from "@/contracts/skills";
import { cn } from "@/lib/cn";
import { ExpandIcon } from "./icons";
import { ImageLightbox } from "./image-lightbox";

export interface PlateFrameProps {
  plate: VisualPlate;
  priority?: boolean;
  className?: string;
}

export function PlateFrame({
  plate,
  priority = false,
  className,
}: PlateFrameProps) {
  const [open, setOpen] = useState(false);
  const [triggerOrigin, setTriggerOrigin] = useState<"image" | "button">("image");
  const imageTriggerRef = useRef<HTMLButtonElement | null>(null);
  const buttonTriggerRef = useRef<HTMLButtonElement | null>(null);

  const plateLabel = `Plate ${plate.plateNumber}`;

  function openFrom(origin: "image" | "button") {
    setTriggerOrigin(origin);
    setOpen(true);
  }

  return (
    <>
      <figure
        className={cn(
          "m-0 flex flex-col overflow-hidden rounded-lg border border-border-subtle bg-surface editorial-shadow-sm",
          className
        )}
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle px-5 py-4">
          <div className="min-w-0 flex-1">
            <span className="block font-mono text-xs font-semibold tracking-[0.06em] text-accent-vein uppercase tabular-nums">
              {plateLabel}
            </span>
            <h3 className="m-0 mt-0.5 font-display text-lg font-semibold text-ink">
              {plate.title}
            </h3>
          </div>
          <button
            ref={buttonTriggerRef}
            type="button"
            aria-haspopup="dialog"
            onClick={() => openFrom("button")}
            aria-label={`Inspect ${plateLabel}: ${plate.title} at full resolution`}
            className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-sm border border-border bg-bg px-3.5 py-2 font-sans text-sm font-semibold text-ink transition-colors duration-150 hover:border-primary hover:bg-primary-tint hover:text-primary"
          >
            <ExpandIcon />
            <span>Inspect</span>
          </button>
        </div>

        <div className="flex flex-1 items-center bg-plate-mat p-3">
          <button
            ref={imageTriggerRef}
            type="button"
            aria-haspopup="dialog"
            onClick={() => openFrom("image")}
            aria-label={`Open ${plateLabel}: ${plate.title} in full-resolution Lightbox`}
            className="block w-full cursor-zoom-in overflow-hidden rounded-sm border border-plate-border bg-plate-mat p-0 transition-colors duration-150 hover:border-primary"
          >
            <img
              src={plate.src}
              width={plate.width}
              height={plate.height}
              alt={plate.alt}
              loading={priority ? "eager" : "lazy"}
              className="block h-auto w-full"
            />
          </button>
        </div>

        <figcaption className="border-t border-border-subtle px-5 py-3.5 text-sm text-ink-muted">
          {plate.caption}
        </figcaption>
      </figure>

      <ImageLightbox
        open={open}
        onClose={() => setOpen(false)}
        title={plate.title}
        kicker={plateLabel}
        caption={plate.caption}
        src={plate.src}
        width={plate.width}
        height={plate.height}
        alt={plate.alt}
        triggerRef={
          triggerOrigin === "button" ? buttonTriggerRef : imageTriggerRef
        }
      />
    </>
  );
}
