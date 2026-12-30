import Link from "next/link";
import type { ProfileData, QuickModuleCard } from "@/contracts/profile";
import { ArrowRightIcon, ExternalLink } from "@/components/ui";

const destinationKickers: Record<QuickModuleCard["href"], string> = {
  "/skills": "4 Packs · 34 Playbooks",
  "/sdlc": "8-Stage Workflow",
  "/knowledge": "4 Topics · Copy-Ready",
};

export interface HomeViewProps {
  data: ProfileData;
}

export function HomeView({ data }: HomeViewProps) {
  return (
    <div className="mx-auto w-full max-w-[74rem] px-5 pt-7 pb-18 md:px-8 md:pt-9 md:pb-22">
      {/* Panoramic Sliced Malachite Banner */}
      <section
        aria-labelledby="home-title"
        className="editorial-shadow-md relative flex min-h-[22rem] items-end overflow-hidden rounded-lg border border-border-subtle bg-hero-bg md:min-h-[26.5rem]"
      >
        <img
          src="/assets/generated/malachite-agate-banner.jpg"
          alt="Close-up cross-section of banded natural malachite and green agate mineral strata with subtle ochre veins"
          width={1344}
          height={756}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[64%_46%]"
        />
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 max-w-[46rem] px-6 py-8 md:px-12 md:py-13">
          <p className="mb-3 text-xs font-semibold tracking-[0.1em] uppercase text-hero-eyebrow">
            {data.pageTitle} · Michał (@phxphoenix)
          </p>
          <h1
            id="home-title"
            className="mb-4 font-display text-[clamp(2.125rem,4.4vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.025em] text-hero-fg"
          >
            Grounded product leadership meets structured AI delivery.
          </h1>
          <p className="mb-7 max-w-[58ch] text-[1.0625rem] leading-[1.65] text-hero-muted">
            {data.openingIntro}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/skills"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-primary bg-primary px-5 py-2.5 text-[0.9375rem] font-semibold text-primary-fg no-underline transition-colors duration-150 hover:border-primary-hover hover:bg-primary-hover"
            >
              <span>Explore Skills Portfolio</span>
              <ArrowRightIcon />
            </Link>
            <Link
              href="/sdlc"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-lightbox-btn-border bg-lightbox-btn-bg/85 px-5 py-2.5 text-[0.9375rem] font-semibold text-hero-fg no-underline transition-colors duration-150 hover:bg-lightbox-btn-hover"
            >
              <span>How This Site Was Built</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Ruled At a Glance Strip */}
      <section
        aria-labelledby="glance-heading"
        className="mt-9 border-y border-border-subtle py-5"
      >
        <h2
          id="glance-heading"
          className="mb-3 text-xs font-semibold tracking-[0.08em] uppercase text-accent-vein"
        >
          At a Glance
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {data.atAGlance.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[0.9375rem] font-medium text-ink tabular-nums"
            >
              <span
                className="mt-[0.48rem] h-2 w-2 shrink-0 rounded-full bg-primary"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Asymmetric 7/5 About Me & Credentials Rail */}
      <section
        aria-labelledby="about-heading"
        className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-[7fr_5fr] lg:gap-14"
      >
        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.08em] uppercase text-accent-vein">
            Background
          </p>
          <h2
            id="about-heading"
            className="mb-5 font-display text-[clamp(1.625rem,2.5vw,2.125rem)] leading-[1.18] font-medium tracking-[-0.02em] text-ink"
          >
            About Me
          </h2>
          <div className="space-y-5">
            {data.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-[64ch] text-[1.0625rem] leading-[1.72] text-ink"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <aside
          aria-label="Certifications and public profiles"
          className="editorial-shadow-sm rounded-md border border-border-subtle bg-surface p-6"
        >
          <div>
            <h2 className="mb-3 text-xs font-semibold tracking-[0.08em] uppercase text-accent-vein">
              Certifications
            </h2>
            <div className="grid gap-3">
              {data.certifications.map((cert) => (
                <div key={cert.code} className="flex items-start gap-3">
                  <span className="inline-flex min-w-[3.75rem] items-center justify-center rounded-sm bg-primary-tint px-2 py-1 font-mono text-[0.8125rem] font-semibold text-primary">
                    {cert.code}
                  </span>
                  <div>
                    <p className="m-0 text-[0.9375rem] font-semibold text-ink">
                      {cert.fullName}
                    </p>
                    <p className="mt-0.5 mb-0 text-sm text-ink-muted">
                      {cert.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-border-subtle pt-6">
            <h2 className="mb-3 text-xs font-semibold tracking-[0.08em] uppercase text-accent-vein">
              Public Profiles
            </h2>
            <div className="grid gap-2">
              {data.outboundLinks.map((link) => (
                <ExternalLink
                  key={link.id}
                  href={link.href}
                  className="flex min-h-11 w-full items-center justify-between rounded-sm border border-border-subtle bg-bg px-3 py-2 text-[0.9375rem] font-medium text-ink no-underline transition-colors duration-150 hover:border-primary hover:bg-primary-tint [&>span]:flex [&>span]:w-full [&>span]:items-center [&>span]:justify-between [&>span]:gap-3"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-ink-muted">
                    {link.handle ?? link.label} ↗
                  </span>
                </ExternalLink>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {/* Enterprise Portfolio Pillars (2x2 Swiss Ruled Ledger) */}
      <section
        aria-labelledby="pillars-heading"
        className="mt-16 border-t border-border-subtle pt-10"
      >
        <p className="mb-3 text-xs font-semibold tracking-[0.08em] uppercase text-accent-vein">
          Product Ownership Craft
        </p>
        <h2
          id="pillars-heading"
          className="mb-3 font-display text-[clamp(1.625rem,2.5vw,2.125rem)] leading-[1.18] font-medium tracking-[-0.02em] text-ink"
        >
          Enterprise Portfolio Pillars
        </h2>
        <p className="mb-7 max-w-[60ch] text-base text-ink-muted">
          Four interconnected internal web applications supporting around 2,000
          colleagues in daily operations and regulatory compliance.
        </p>
        <div className="grid grid-cols-1 overflow-hidden rounded-md border-t border-l border-border-subtle bg-surface md:grid-cols-2">
          {data.portfolioPillars.map((pillar) => (
            <article
              key={pillar.id}
              className="border-r border-b border-border-subtle px-7 py-6"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.06em] text-accent-vein tabular-nums">
                {pillar.indexLabel}
              </span>
              <h3 className="my-2 font-display text-xl font-semibold tracking-[-0.015em] text-ink">
                {pillar.title}
              </h3>
              <p className="m-0 text-[0.9375rem] text-ink-muted">
                {pillar.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* AI-Enhanced PO Workflow Band */}
      <section
        aria-labelledby="workflow-heading"
        className="mt-14 rounded-md border border-border-subtle bg-surface-muted p-6 md:p-8"
      >
        <p className="mb-3 text-xs font-semibold tracking-[0.08em] uppercase text-accent-vein">
          How I Work
        </p>
        <h2
          id="workflow-heading"
          className="mb-4 font-display text-[clamp(1.625rem,2.5vw,2.125rem)] leading-[1.18] font-medium tracking-[-0.02em] text-ink"
        >
          AI-Enhanced Product Ownership
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {data.aiWorkflowSummary.map((item) => (
            <div key={item.title}>
              <h3 className="mb-1.5 text-base font-semibold text-ink">
                {item.title}
              </h3>
              <p className="m-0 text-[0.9375rem] text-ink-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Three Destination Cards */}
      <section aria-labelledby="explore-heading" className="mt-16">
        <p className="mb-3 text-xs font-semibold tracking-[0.08em] uppercase text-accent-vein">
          Navigate the Hub
        </p>
        <h2
          id="explore-heading"
          className="mb-5 font-display text-[clamp(1.625rem,2.5vw,2.125rem)] leading-[1.18] font-medium tracking-[-0.02em] text-ink"
        >
          Where to go next
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {data.quickLinks.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="editorial-shadow-sm group flex flex-col justify-between rounded-md border border-border-subtle bg-surface p-6 text-ink no-underline transition-all duration-150 hover:-translate-y-0.5 hover:border-primary"
            >
              <div>
                <span className="font-mono text-xs font-semibold tracking-[0.06em] uppercase text-primary tabular-nums">
                  {destinationKickers[card.href]}
                </span>
                <h3 className="my-2 font-display text-[1.375rem] font-semibold tracking-[-0.015em] text-ink">
                  {card.title}
                </h3>
                <p className="mb-5 text-[0.9375rem] text-ink-muted">
                  {card.summary}
                </p>
              </div>
              <span className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-primary">
                <span>{card.ctaLabel}</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
