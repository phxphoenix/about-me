import type { SdlcShowcase } from "@/contracts/sdlc";
import {
  Badge,
  Card,
  Divider,
  ExternalLink,
  PlateFrame,
} from "@/components/ui";
import { sdlcCircuitBreakerNote, sdlcCostProfiles } from "@/data/sdlc";

export interface SdlcShowcaseViewProps {
  data: SdlcShowcase;
}

export function SdlcShowcaseView({ data }: SdlcShowcaseViewProps) {
  return (
    <div className="mx-auto w-full max-w-[74rem] px-5 pt-10 pb-20 md:px-8">
      {/* Masthead */}
      <section
        aria-labelledby="sdlc-title"
        className="max-w-[52rem] border-b border-border-subtle pb-8"
      >
        <p className="m-0 mb-2 font-sans text-xs font-semibold tracking-[0.08em] text-accent-vein uppercase">
          Full-Team AI Software Builder · v2.2.0
        </p>
        <h1
          id="sdlc-title"
          className="m-0 mb-3 font-display text-[clamp(2rem,3.8vw,3rem)] leading-[1.08] font-medium tracking-[-0.025em] text-ink"
        >
          SDLC Engine
        </h1>
        <p className="m-0 max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink-muted">
          A coordinated 7-role AI software team (+ optional Skill Curator)
          orchestrated around the 4-pack Agensi workflow. Requirements, visual
          design, skill curation, test-first coding, security review, and
          release each follow clear artifacts and explicit human approval gates.
        </p>
      </section>

      {/* 4 Adaptive Tracks */}
      <section aria-labelledby="tracks-heading" className="mt-13">
        <p className="m-0 mb-2 font-sans text-xs font-semibold tracking-[0.08em] text-accent-vein uppercase">
          Track Triage
        </p>
        <h2
          id="tracks-heading"
          className="m-0 mb-2 font-display text-[clamp(1.5rem,2.5vw,2rem)] font-medium tracking-[-0.02em] text-ink"
        >
          4 Adaptive Tracks
        </h2>
        <p className="m-0 mb-6 max-w-[62ch] text-base text-ink-muted">
          Work is sized to its real risk rather than forcing a typo fix through
          a greenfield process.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.tracks.map((track) => (
            <Card
              key={track.id}
              className="flex flex-col border-t-2 border-t-primary p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold tracking-[0.04em] text-primary uppercase">
                  {track.id}
                </span>
                <Badge variant="primary">{track.name}</Badge>
              </div>
              <p className="mt-3 mb-4 flex-1 text-[0.9375rem] leading-relaxed text-ink">
                {track.whenToUse}
              </p>
              <Divider className="my-0 mb-2.5" />
              <p className="m-0 text-[0.8125rem] text-ink-muted">
                {track.keyGates}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* 8-Stage End-to-End Walkthrough */}
      <section aria-labelledby="stages-heading" className="mt-14">
        <p className="m-0 mb-2 font-sans text-xs font-semibold tracking-[0.08em] text-accent-vein uppercase">
          End-to-End Flow
        </p>
        <h2
          id="stages-heading"
          className="m-0 mb-6 font-display text-[clamp(1.5rem,2.5vw,2rem)] font-medium tracking-[-0.02em] text-ink"
        >
          8 Core Stages
        </h2>

        <ol className="m-0 list-none border-t border-border-subtle p-0">
          {data.stages.map((stage) => (
            <li
              key={stage.slug}
              className="grid grid-cols-[3.25rem_1fr] items-start gap-x-4 gap-y-2 border-b border-border-subtle py-6 lg:grid-cols-[4rem_16rem_1fr_14rem] lg:gap-x-6"
            >
              <span className="pt-0.5 font-mono text-[0.9375rem] font-semibold text-accent-vein tabular-nums">
                {String(stage.step).padStart(2, "0")}
              </span>
              <h3 className="m-0 font-display text-xl leading-snug font-semibold text-ink">
                {stage.title}
              </h3>
              <div className="col-start-2 lg:col-start-auto">
                <p className="m-0 text-[0.9375rem] leading-relaxed text-ink-muted">
                  {stage.summary}
                </p>
                <p className="m-0 mt-2 text-xs font-medium text-ink">
                  Guardrail: <span className="text-ink-muted">{stage.guardrail}</span>
                </p>
              </div>
              <div className="col-start-2 flex flex-col items-start gap-1.5 text-[0.8125rem] text-ink-muted lg:col-start-auto">
                <Badge variant="neutral">{stage.keyArtifact}</Badge>
                <span>Lead: {stage.leadRole}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 7 Core AI Roles + Optional Skill Curator */}
      <section aria-labelledby="roles-heading" className="mt-14">
        <p className="m-0 mb-2 font-sans text-xs font-semibold tracking-[0.08em] text-accent-vein uppercase">
          Specialist Team Roster
        </p>
        <h2
          id="roles-heading"
          className="m-0 mb-2 font-display text-[clamp(1.5rem,2.5vw,2rem)] font-medium tracking-[-0.02em] text-ink"
        >
          7 Core AI Roles + Optional Skill Curator
        </h2>
        <p className="m-0 mb-6 max-w-[62ch] text-base text-ink-muted">
          Coordinated by the Orchestrator so discovery, design, architecture,
          coding, QA, security, and release stay cleanly separated with zero
          self-grading.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.coreRoles.map((role, index) => (
            <Card key={role.id} className="flex flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-accent-vein tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Badge variant="neutral">Core Role</Badge>
              </div>
              <h3 className="m-0 mt-2.5 font-display text-lg font-semibold text-ink">
                {role.name}
              </h3>
              <p className="m-0 mt-2 text-sm leading-relaxed text-ink-muted">
                {role.responsibility}
              </p>
            </Card>
          ))}

          <Card
            variant="muted"
            className="flex flex-col border-dashed border-border p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                +1
              </span>
              <Badge variant="accent">Optional</Badge>
            </div>
            <h3 className="m-0 mt-2.5 font-display text-lg font-semibold text-ink">
              {data.optionalRole.name}
            </h3>
            <p className="m-0 mt-2 text-sm leading-relaxed text-ink-muted">
              {data.optionalRole.responsibility}
            </p>
          </Card>
        </div>
      </section>

      {/* Model-Aware Routing (T0–T3) */}
      <section aria-labelledby="routing-heading" className="mt-14">
        <p className="m-0 mb-2 font-sans text-xs font-semibold tracking-[0.08em] text-accent-vein uppercase">
          Cost &amp; Risk Discipline
        </p>
        <h2
          id="routing-heading"
          className="m-0 mb-2 font-display text-[clamp(1.5rem,2.5vw,2rem)] font-medium tracking-[-0.02em] text-ink"
        >
          Smart Model &amp; Cost Routing (T0–T3)
        </h2>
        <p className="m-0 mb-6 max-w-[62ch] text-base text-ink-muted">
          Assigns every stage and slice a capability tier and reasoning effort,
          paired with selectable cost profiles so critical security and
          architecture work never runs under-powered.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.routingTiers.map((tier) => (
            <Card key={tier.tier} className="flex flex-col p-5">
              <span className="font-mono text-lg font-semibold text-primary tabular-nums">
                {tier.tier}
              </span>
              <h3 className="m-0 mt-1 mb-2 text-[0.9375rem] font-semibold text-ink">
                {tier.label}
              </h3>
              <p className="m-0 mb-3 flex-1 text-sm leading-relaxed text-ink-muted">
                {tier.typicalUse}
              </p>
              <span className="font-mono text-xs font-medium text-accent-vein">
                {tier.defaultEffort}
              </span>
            </Card>
          ))}
        </div>

        {/* Saver / Balanced / Max Cost Profiles */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {sdlcCostProfiles.map((profile) => (
            <div
              key={profile.id}
              className="rounded-md border border-border-subtle bg-surface-muted px-4 py-3.5"
            >
              <div className="flex items-center gap-2">
                <Badge
                  variant={profile.id === "balanced" ? "primary" : "neutral"}
                >
                  {profile.name}
                </Badge>
                <span className="font-mono text-xs text-ink-muted">
                  Cost profile
                </span>
              </div>
              <p className="m-0 mt-2 text-sm text-ink-muted">
                {profile.summary}
              </p>
            </div>
          ))}
        </div>

        {/* Safety Floors: Critic >= Author & 3-round circuit breaker */}
        <div className="mt-4 space-y-3">
          <p className="m-0 rounded-sm border-l-[3px] border-l-primary bg-primary-tint px-4.5 py-3.5 text-[0.9375rem] text-ink">
            {data.criticFloorNote}
          </p>
          <p className="m-0 rounded-sm border-l-[3px] border-l-accent-vein bg-surface-muted px-4.5 py-3.5 text-[0.9375rem] text-ink">
            {sdlcCircuitBreakerNote}
          </p>
        </div>
      </section>

      {/* Harmonized Architectural Plate 03 */}
      <section aria-labelledby="workflow-plate-heading" className="mt-14">
        <p className="m-0 mb-2 font-sans text-xs font-semibold tracking-[0.08em] text-accent-vein uppercase">
          Visual Workflow Guide
        </p>
        <h2
          id="workflow-plate-heading"
          className="m-0 mb-2 font-display text-[clamp(1.5rem,2.5vw,2rem)] font-medium tracking-[-0.02em] text-ink"
        >
          How Your AI Software Team Works
        </h2>
        <p className="m-0 mb-6 max-w-[62ch] text-base text-ink-muted">
          From a rough idea and human approval checkpoint to independent QA and
          Security audits and a ready-to-merge Pull Request — harmonized to this
          site&apos;s limestone and malachite palette. Select the plate to
          inspect it at full resolution.
        </p>

        <PlateFrame
          plate={data.workflowPlate}
          className="mx-auto max-w-[56rem]"
        />
      </section>

      {/* Built with this SDLC — Inlaid Mineral Meta-Showcase */}
      <section
        aria-labelledby="meta-heading"
        className="mt-16 rounded-lg border border-code-border bg-code-bg px-6 py-8 text-code-text md:px-10 md:py-11"
      >
        <p className="m-0 mb-2 font-sans text-xs font-semibold tracking-[0.08em] text-lightbox-kicker uppercase">
          Meta-Showcase · about-me
        </p>
        <h2
          id="meta-heading"
          className="m-0 mb-3 font-display text-[clamp(1.625rem,2.8vw,2.375rem)] font-medium tracking-[-0.02em] text-hero-fg"
        >
          {data.builtWithSdlc.heading}
        </h2>
        <p className="m-0 mb-7 max-w-[62ch] text-base leading-relaxed text-hero-muted">
          {data.builtWithSdlc.intro}
        </p>

        <div className="mb-7 grid grid-cols-1 gap-4 md:grid-cols-2">
          {data.builtWithSdlc.highlights.map((item) => (
            <article
              key={item.phase}
              className="rounded-md border border-code-border bg-code-toolbar p-4.5"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.06em] text-hero-eyebrow uppercase">
                {item.phase}
              </span>
              <h3 className="m-0 mt-1 mb-1.5 font-sans text-base font-semibold text-hero-fg">
                {item.artifact}
              </h3>
              <p className="m-0 text-sm leading-relaxed text-code-meta">
                {item.outcome}
              </p>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <ExternalLink
            href={data.builtWithSdlc.flagshipPackUrl}
            showIcon
            className="lightbox-focus inline-flex min-h-11 items-center rounded-sm border border-primary bg-primary px-5 py-2.5 text-[0.9375rem] font-semibold text-primary-fg no-underline transition-colors duration-150 hover:border-primary-hover hover:bg-primary-hover"
          >
            Full-Team AI Software Builder ($9.99)
          </ExternalLink>
          <ExternalLink
            href={data.builtWithSdlc.repoUrl}
            showIcon
            className="lightbox-focus inline-flex min-h-11 items-center rounded-sm border border-lightbox-btn-border bg-lightbox-btn-bg px-5 py-2.5 text-[0.9375rem] font-semibold text-lightbox-text no-underline transition-colors duration-150 hover:bg-lightbox-btn-hover"
          >
            Inspect Source Repository
          </ExternalLink>
          <ExternalLink
            href={data.builtWithSdlc.creatorHubUrl}
            showIcon
            className="lightbox-focus inline-flex min-h-11 items-center rounded-sm border border-lightbox-btn-border bg-lightbox-btn-bg px-5 py-2.5 text-[0.9375rem] font-semibold text-lightbox-text no-underline transition-colors duration-150 hover:bg-lightbox-btn-hover"
          >
            Agensi Creator Hub
          </ExternalLink>
        </div>
      </section>
    </div>
  );
}
