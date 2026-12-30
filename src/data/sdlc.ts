import { SdlcShowcaseSchema, type SdlcShowcase } from "@/contracts/sdlc";
import { siteConfig } from "@/lib/site-config";

export interface SdlcCostProfile {
  id: "saver" | "balanced" | "max";
  name: string;
  summary: string;
}

export const sdlcCostProfiles: readonly SdlcCostProfile[] = [
  {
    id: "saver",
    name: "Saver",
    summary:
      "Routes routine tasks to lean models while keeping the Critic >= Author safety floor intact.",
  },
  {
    id: "balanced",
    name: "Balanced",
    summary:
      "Default profile pairing fast execution on standard slices with deep reasoning on architecture and audits.",
  },
  {
    id: "max",
    name: "Max",
    summary:
      "Allocates top-tier reasoning across design, implementation, and verification for high-stakes deliveries.",
  },
] as const;

export const sdlcCircuitBreakerNote =
  "3-round rework circuit breaker: if a slice fails verification across 3 consecutive rework cycles, automation halts and escalates cleanly to human review instead of burning tokens in a loop.";

export const sdlcShowcase: SdlcShowcase = SdlcShowcaseSchema.parse({
  tracks: [
    {
      id: "quick",
      name: "Quick Fix",
      whenToUse:
        "Small text edits, config tweaks, or focused single-file changes with clear boundaries.",
      keyGates: "Gates: quick spec, targeted tests, commit check.",
    },
    {
      id: "debug",
      name: "Bug Hunt / Debug",
      whenToUse:
        "Intermittent failures, regressions, or defects whose root cause needs evidence first.",
      keyGates: "Gates: reproduction test, RCA report, regression sweep.",
    },
    {
      id: "feature",
      name: "New Feature",
      whenToUse:
        "New product capability inside an existing repository with contracts or UI impact.",
      keyGates: "Gates: spec, design sync, slice plan, QA + SecOps.",
    },
    {
      id: "greenfield",
      name: "Brand-New App / Greenfield",
      whenToUse:
        "A complete product from zero — including architecture, design system, and release setup.",
      keyGates: "Gates: full 8-stage pipeline + human approval gate.",
    },
  ],
  coreRoles: [
    {
      id: "analyst",
      name: "Product Analyst",
      responsibility:
        "Turns rough ideas into clear scope boundaries, privacy rules, and testable Given/When/Then acceptance criteria.",
      optional: false,
    },
    {
      id: "designer",
      name: "UI & Brand Designer",
      responsibility:
        "Establishes bespoke DESIGN.md v2 visual systems, verified Light/Dark WCAG AA tokens, and clickable HTML mockups.",
      optional: false,
    },
    {
      id: "architect",
      name: "System Architect",
      responsibility:
        "Defines module boundaries, shared Zod/API contracts, Architecture Decision Records, and a file-disjoint vertical slice DAG.",
      optional: false,
    },
    {
      id: "coder",
      name: "Implementation Engineer",
      responsibility:
        "Builds assigned vertical slices with test-first discipline, strict file ownership, and atomic conventional commits.",
      optional: false,
    },
    {
      id: "qa",
      name: "Independent QA Auditor",
      responsibility:
        "Audits every acceptance criterion, multi-viewport layout fidelity, keyboard ergonomics, and WCAG 2.1 AA compliance.",
      optional: false,
    },
    {
      id: "secops",
      name: "DevSecOps Auditor",
      responsibility:
        "Reviews diffs for OWASP Top 10 flaws, CSP/XSS boundaries, privacy rules, secret leaks, and dependency health.",
      optional: false,
    },
    {
      id: "release",
      name: "Release Engineer",
      responsibility:
        "Evaluates SemVer impact, updates CHANGELOG.md, pushes verified branches, and opens Pull Requests and Draft Releases.",
      optional: false,
    },
  ],
  optionalRole: {
    id: "curator",
    name: "Skill Curator",
    responsibility:
      "Runs 4-way anti-bloat capability gap triage, stages missing project skills locally, and promotes refined playbooks only when approved.",
    optional: true,
  },
  stages: [
    {
      step: 1,
      slug: "discovery",
      title: "Discovery & Adaptive Tracks",
      summary:
        "Classifies work into Quick Fix, Bug Hunt, New Feature, or Greenfield and captures scope boundaries, privacy rules, and numbered Given/When/Then acceptance criteria (AC-*).",
      leadRole: "Orchestrator & Product Analyst",
      keyArtifact: "docs/specs/<slug>.md",
      guardrail: "No technical planning begins until scope and AC-* are testable.",
    },
    {
      step: 2,
      slug: "design-discovery",
      title: "Hybrid Design Discovery & DESIGN.md v2",
      summary:
        "Establishes a domain-specific visual world, verified Light/Dark WCAG 2.1 AA tokens, Copy Guardian microcopy rules, and a local visual asset manifest.",
      leadRole: "UI & Brand Designer",
      keyArtifact: "docs/design/DESIGN.md",
      guardrail: "Blocks generic templates and verifies contrast before UI coding.",
    },
    {
      step: 3,
      slug: "skill-curation",
      title: "Dynamic Skill Curation",
      summary:
        "Runs 4-way anti-bloat triage: reuse existing stack playbooks, extend them, stage a missing skill locally via the optional Skill Curator, or keep work minimal.",
      leadRole: "Optional: Skill Curator",
      keyArtifact: "staged-skills/",
      guardrail: "Loads only stack rules the active repository actually needs.",
    },
    {
      step: 4,
      slug: "architecture-plan",
      title: "Architecture, Plan & Model-Aware Routing",
      summary:
        "Locks module boundaries, shared contracts, ADRs, a file-disjoint vertical slice DAG, and T0–T3 capability/effort routing across Saver, Balanced, or Max cost profiles.",
      leadRole: "System Architect",
      keyArtifact: "plan.md + docs/adr/",
      guardrail: "Every slice owns disjoint files so parallel waves cannot collide.",
    },
    {
      step: 5,
      slug: "ui-prototyping-gate",
      title: "UI Prototyping & Human Approval Gate",
      summary:
        "Generates clickable, CSP-hardened HTML preview mockups across populated, filtered, empty, and modal states so the stakeholder approves before production code starts.",
      leadRole: "UI Designer & Stakeholder",
      keyArtifact: "mockups/*.html + approve-plan",
      guardrail: "Zero production code is written until explicit human sign-off.",
    },
    {
      step: 6,
      slug: "dag-tdd-coding",
      title: "Wave 1 Foundation + Parallel DAG TDD Coding",
      summary:
        "Ships shared contracts, security headers, and design tokens first, then executes independent vertical slices in parallel worktrees with test-first verification.",
      leadRole: "Implementation Engineer",
      keyArtifact: "feat/<slug> slices",
      guardrail: "Every slice runs typecheck, lint, unit/component tests, and craft audit.",
    },
    {
      step: 7,
      slug: "parallel-qa-secops",
      title: "Parallel QA & SecOps Gates",
      summary:
        "Two independent auditors verify every acceptance criterion, multi-viewport visual craft, OWASP risks, CSP headers, and supply-chain health in parallel.",
      leadRole: "QA & DevSecOps Auditors",
      keyArtifact: "qa + secops reports",
      guardrail: "Critic >= Author floor + 3-round rework circuit breaker.",
    },
    {
      step: 8,
      slug: "hard-hooks-release",
      title: "Universal Hard Hooks & Automated Release",
      summary:
        "Local Git and runtime hooks block pushes until both QA and SecOps record PASS on disk; only then are SemVer changelogs, Pull Requests, and Draft Releases opened.",
      leadRole: "Release Engineer",
      keyArtifact: "PR + Draft Release",
      guardrail: "Never force-pushes or auto-merges directly into main.",
    },
  ],
  routingTiers: [
    {
      tier: "T0",
      label: "Mechanical & Packaging",
      typicalUse:
        "Release chores, changelog updates, PR summaries, and deterministic formatting.",
      defaultEffort: "Default effort: low",
    },
    {
      tier: "T1",
      label: "Focused Low-Risk Edits",
      typicalUse:
        "Small copy updates, minor bug fixes, and well-scoped documentation patches.",
      defaultEffort: "Default effort: medium",
    },
    {
      tier: "T2",
      label: "Standard Feature Slices",
      typicalUse:
        "Isolated UI routes, filters, state modules, schemas, and E2E verification tests.",
      defaultEffort: "Default effort: medium–high",
    },
    {
      tier: "T3",
      label: "Architecture & Security",
      typicalUse:
        "High-risk foundations, CSP/XSS boundaries, design contracts, and independent audits.",
      defaultEffort: "Default effort: high+",
    },
  ],
  criticFloorNote:
    "Critic >= Author Floor: Independent QA and SecOps reviewers always run at or above the highest author tier and reasoning effort used in the run. When any slice touches a high-risk boundary, DevSecOps is locked to T3 with at least high effort.",
  workflowPlate: {
    id: "workflow",
    plateNumber: "03",
    title: "How Your AI Software Team Works: End-to-End Workflow",
    caption:
      "Full workflow powering the $9.99 Full-Team AI Software Builder pack alongside the optional Skill Curator, Free Build Spec, UI Designer Pro, and 10-stack Playbooks pack.",
    src: "/assets/generated/agensi-plate-workflow.png",
    width: 2400,
    height: 3080,
    alt: "Plate 03: End-to-end diagram showing Phase 1 (Clarify Scope, Pick Right Tools, Design & Plan), Human Approval Checkpoint, Phase 2 (Build in Steps, Double-Check QA and Security, Ship Safely), smart AI cost presets, built-in safety guards, and the 4 Agensi packs.",
  },
  builtWithSdlc: {
    heading: "Built with this SDLC",
    intro:
      "This website is not a mock diagram — it was planned, designed, reviewed, and structured through the exact same 7-role (+ optional Skill Curator) greenfield workflow shown above.",
    repoUrl: siteConfig.aboutMeRepoUrl,
    flagshipPackUrl: siteConfig.agensiPackUrls.fullTeamBuilder,
    creatorHubUrl: siteConfig.agensiUrl,
    highlights: [
      {
        phase: "Discovery",
        artifact: "docs/specs/about-me.md",
        outcome:
          "Locked verbatim Home copy, 11 testable Acceptance Criteria, employer anonymization, and minimal Knowledge Base seed scope.",
      },
      {
        phase: "Design & Prototyping",
        artifact: "docs/design/DESIGN.md + 4 Mockups",
        outcome:
          "Calibrated the Sliced Malachite & Archival Limestone system in Stitch with 3 harmonized plates, Lightbox dialogs, and WCAG AA token checks.",
      },
      {
        phase: "Architecture & DAG",
        artifact: "2 ADRs + 6 Vertical Slices",
        outcome:
          "Wave 1 security and design foundation (T3), 4 parallel file-disjoint route slices (T2), and cross-route privacy and E2E verification.",
      },
      {
        phase: "Verification & Release",
        artifact: "Dual T3 QA + SecOps Gates",
        outcome:
          "Verified multi-viewport accessibility, CSP headers, safe tokenized rendering, and zero sensitive strings before opening the release PR.",
      },
    ],
  },
});
