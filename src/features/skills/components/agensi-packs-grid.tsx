import type { AgensiPack } from "@/contracts/skills";
import { Badge, buttonVariants, Card, ExternalLink } from "@/components/ui";
import { cn } from "@/lib/cn";

export interface AgensiPacksGridProps {
  packs: readonly AgensiPack[];
}

export function AgensiPacksGrid({ packs }: AgensiPacksGridProps) {
  return (
    <section aria-labelledby="packs-heading" className="mt-14">
      <div className="mb-6">
        <p className="m-0 mb-1.5 font-mono text-xs font-semibold tracking-[0.08em] text-accent-vein uppercase">
          Live on Agensi
        </p>
        <h2
          id="packs-heading"
          className="m-0 mb-1.5 font-display text-[clamp(1.5rem,2.5vw,2.0625rem)] leading-[1.18] font-medium tracking-[-0.02em] text-ink"
        >
          4 Modular Skill Packs
        </h2>
        <p className="m-0 max-w-[62ch] text-ink-muted">
          Install a single pack to solve one bottleneck, or pair all four for
          complete end-to-end delivery from idea to verified pull request.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {packs.map((pack) => {
          const isFree = pack.pricingModel === "free";
          const isFlagship = pack.id === "full-team-builder";
          const priceDisplay = isFree
            ? pack.priceLabel
            : `${pack.priceLabel} one-time`;

          return (
            <Card
              key={pack.id}
              variant={isFlagship ? "featured" : isFree ? "free" : "default"}
              className={cn(
                "flex flex-col gap-4 border-t-[3px]",
                isFree ? "border-t-accent-vein" : "border-t-primary"
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <span className="font-mono text-xs font-semibold tracking-[0.05em] text-accent-vein uppercase">
                  {pack.funnelRole}
                </span>
                {isFlagship ? (
                  <span className="inline-flex items-center rounded-sm bg-primary px-2.5 py-0.5 font-mono text-xs font-semibold text-primary-fg tabular-nums">
                    {priceDisplay}
                  </span>
                ) : (
                  <Badge variant={isFree ? "success" : "primary"}>
                    {priceDisplay}
                  </Badge>
                )}
              </div>

              <h3 className="m-0 font-display text-[1.375rem] leading-[1.24] font-semibold tracking-[-0.015em] text-ink">
                {pack.title}
              </h3>

              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted tabular-nums">
                <span>{pack.version}</span>
                <span aria-hidden="true">·</span>
                <span>{pack.fileCount} files</span>
              </div>

              <p className="m-0 text-[0.96875rem] leading-[1.58] text-ink">
                {pack.summary}
              </p>

              <div className="flex-1">
                <p className="m-0 mb-1.5 text-xs font-semibold tracking-[0.06em] text-ink-muted uppercase">
                  What it does
                </p>
                <ul className="m-0 space-y-1.5 pl-4 text-sm text-ink-muted">
                  {pack.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                <span className="text-[0.8125rem] text-ink-muted">
                  {pack.category} · {pack.secondaryCategory}
                </span>
                <ExternalLink
                  href={pack.agensiUrl}
                  showIcon
                  className={buttonVariants({ variant: "primary", size: "md" })}
                >
                  View on Agensi
                </ExternalLink>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
