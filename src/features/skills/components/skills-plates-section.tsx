import type { VisualPlate } from "@/contracts/skills";
import { PlateFrame } from "@/components/ui";

export interface SkillsPlatesSectionProps {
  plates: readonly VisualPlate[];
}

export function SkillsPlatesSection({ plates }: SkillsPlatesSectionProps) {
  return (
    <section
      aria-labelledby="plates-heading"
      className="mt-15 border-t border-border-subtle pt-10"
    >
      <div className="mb-6">
        <p className="m-0 mb-1.5 font-mono text-xs font-semibold tracking-[0.08em] text-accent-vein uppercase">
          Visual Architecture Guides
        </p>
        <h2
          id="plates-heading"
          className="m-0 mb-1.5 font-display text-[clamp(1.5rem,2.5vw,2.0625rem)] leading-[1.18] font-medium tracking-[-0.02em] text-ink"
        >
          Executive Overview &amp; Ecosystem Map
        </h2>
        <p className="m-0 max-w-[62ch] text-ink-muted">
          Two high-resolution plates harmonized to this site&apos;s limestone
          and malachite palette. Select any plate to inspect it full resolution
          in the accessible Lightbox.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
        {plates.map((plate) => (
          <PlateFrame key={plate.id} plate={plate} />
        ))}
      </div>
    </section>
  );
}
