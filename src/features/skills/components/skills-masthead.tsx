import type { SkillsPortfolio } from "@/contracts/skills";
import { siteConfig } from "@/lib/site-config";
import { buttonVariants, ExternalLink } from "@/components/ui";

export interface SkillsMastheadProps {
  portfolio: SkillsPortfolio;
}

export function SkillsMasthead({ portfolio }: SkillsMastheadProps) {
  const { totals, aiTools, version } = portfolio;

  const summaryItems = [
    {
      value: String(totals.packs),
      label: "Ready Packs",
      detail: "1 Free + 3 one-time",
    },
    {
      value: String(totals.playbooks),
      label: "Playbooks",
      detail: `Version ${version}`,
    },
    {
      value: String(totals.techStacks),
      label: "Tech Stacks",
      detail: "Auto-detected per repo",
    },
    {
      value: `${totals.aiRoles}+1`,
      label: "AI Roles",
      detail: `7 core ${totals.optionalRolesNote}`,
    },
    {
      value: String(totals.aiToolsCount),
      label: "AI Tools",
      detail: "Works inside existing repo",
    },
  ];

  return (
    <header className="space-y-6">
      <div className="grid gap-6 border-b border-border-subtle pb-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-7">
          <p className="m-0 mb-2 font-mono text-xs font-semibold tracking-[0.08em] text-accent-vein uppercase">
            Agensi Portfolio · {version}
          </p>
          <h1 className="m-0 mb-3 font-display text-[clamp(2rem,3.8vw,3rem)] leading-[1.08] font-medium tracking-[-0.025em] text-ink">
            Skills Portfolio
          </h1>
          <p className="m-0 max-w-[58ch] text-[1.0625rem] leading-[1.62] text-ink-muted">
            Four modular skill packs published on Agensi that turn any AI coding
            assistant into a disciplined software team — from rough specs and
            clickable mockups to tested, security-checked pull requests.
            One-time purchases, zero API keys or subscriptions.
          </p>
        </div>

        <div className="lg:col-span-5 lg:flex lg:justify-end">
          <div className="flex flex-wrap gap-2.5">
            <ExternalLink
              href={siteConfig.agensiUrl}
              showIcon
              className={buttonVariants({ variant: "primary", size: "md" })}
            >
              Agensi Creator Hub
            </ExternalLink>
            <ExternalLink
              href={siteConfig.githubUrl}
              showIcon
              className={buttonVariants({ variant: "secondary", size: "md" })}
            >
              GitHub Profile
            </ExternalLink>
          </div>
        </div>
      </div>

      <div
        aria-label="Portfolio summary totals"
        className="grid grid-cols-2 gap-4 rounded-md border border-border-subtle bg-surface p-5 editorial-shadow-sm sm:grid-cols-3 lg:grid-cols-5 lg:px-6"
      >
        {summaryItems.map((item) => (
          <div key={item.label} className="flex flex-col gap-0.5">
            <span className="font-mono text-[1.375rem] leading-tight font-semibold text-primary tabular-nums">
              {item.value}
            </span>
            <span className="text-sm font-semibold text-ink">{item.label}</span>
            <span className="text-xs text-ink-muted">{item.detail}</span>
          </div>
        ))}
      </div>

      <div
        aria-label="Supported AI coding tools"
        className="flex flex-wrap items-center gap-2 text-sm text-ink-muted"
      >
        <span className="font-mono text-xs font-semibold tracking-[0.05em] text-accent-vein uppercase">
          Works in
        </span>
        {aiTools.map((tool) => (
          <span
            key={tool}
            className="rounded-sm border border-border-subtle bg-surface-muted px-2.5 py-0.5 font-mono text-xs text-ink"
          >
            {tool}
          </span>
        ))}
      </div>
    </header>
  );
}
