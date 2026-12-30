import {
  SkillsPortfolioSchema,
  type SkillsPortfolio,
  type StackFilterCategory,
} from "@/contracts/skills";
import { siteConfig } from "@/lib/site-config";

export const STACK_FILTER_CATEGORIES: readonly StackFilterCategory[] = [
  "All",
  "Frontend & Web",
  "Backend & APIs",
  "Databases",
  "DevOps & Cloud",
  "AI & Guardrails",
] as const;

export interface SkillsAiRole {
  id: string;
  title: string;
  agentName: string;
  responsibility: string;
  optional?: boolean;
}

export const skillsAiRoles: readonly SkillsAiRole[] = [
  {
    id: "analyst",
    title: "Product Analyst",
    agentName: "sdlc-analyst",
    responsibility:
      "Turns rough ideas into scoped specs with explicit non-goals and testable acceptance criteria.",
  },
  {
    id: "designer",
    title: "UI Designer",
    agentName: "sdlc-designer",
    responsibility:
      "Crafts custom DESIGN.md v2 tokens, Light/Dark contrast rules, and interactive HTML mockups.",
  },
  {
    id: "architect",
    title: "System Architect",
    agentName: "sdlc-architect",
    responsibility:
      "Designs module boundaries, shared contracts, ADRs, and parallel vertical slice plans.",
  },
  {
    id: "coder",
    title: "Software Engineer",
    agentName: "sdlc-coder",
    responsibility:
      "Implements assigned slices test-first with clean boundaries and atomic commits.",
  },
  {
    id: "qa",
    title: "QA Tester",
    agentName: "sdlc-qa",
    responsibility:
      "Audits acceptance criteria, mobile/tablet/desktop polish, and accessibility with fresh context.",
  },
  {
    id: "secops",
    title: "Security Reviewer",
    agentName: "sdlc-secops",
    responsibility:
      "Scans diffs for OWASP flaws, data leaks, unsafe dependencies, and CSP misconfigurations.",
  },
  {
    id: "release",
    title: "Release Manager",
    agentName: "sdlc-release",
    responsibility:
      "Prepares SemVer bumps, release notes, and verified Pull Requests only after both gates pass.",
  },
  {
    id: "curator",
    title: "Skill Curator",
    agentName: "sdlc-curator",
    responsibility:
      "Detects missing stack patterns, stages local reusable playbooks, and sanitizes shared bundles.",
    optional: true,
  },
] as const;

export const skillsPortfolio: SkillsPortfolio = SkillsPortfolioSchema.parse({
  version: "v2.2.0",
  totals: {
    packs: 4,
    playbooks: 34,
    techStacks: 10,
    aiRoles: 7,
    optionalRolesNote: "+ optional Skill Curator",
    aiToolsCount: 6,
  },
  aiTools: [
    "Claude Code",
    "Cursor",
    "Codex CLI",
    "Antigravity",
    "Windsurf",
    "VS Code Copilot",
  ],
  packs: [
    {
      id: "spec-starter",
      title: "App Idea to Build Spec: Scope, Acceptance Tests & Tech Plan",
      priceLabel: "Free",
      priceUsd: 0,
      pricingModel: "free",
      version: "v2.2.0",
      fileCount: 7,
      funnelRole: "01 · Start Here / Free Lead Magnet",
      category: "Product Management",
      secondaryCategory: "Technical Documentation",
      agensiUrl: siteConfig.agensiPackUrls.specStarter,
      summary:
        "Turn a rough app or feature idea into a clear build plan, testable rules, and documented technical choices before your AI writes a single line of code.",
      highlights: [
        "Scans your project before asking 3-5 sharp questions with sensible defaults.",
        "Locks explicit In Scope and Out of Scope boundaries with acceptance tests.",
        "Writes documented technical decisions (ADRs) so architectural choices stay traceable.",
      ],
      audience: "Product Owners, founders, and developers starting a new feature or app.",
      tags: ["discovery", "spec", "acceptance-criteria", "adr", "planning"],
    },
    {
      id: "ui-studio",
      title: "UI & App Designer Pro: Design Systems, Mockups & Visual QA",
      priceLabel: "$5",
      priceUsd: 5,
      pricingModel: "one-time",
      version: "v2.2.0",
      fileCount: 18,
      funnelRole: "02 · Flagship UI Studio",
      category: "Frontend & Web Apps",
      secondaryCategory: "UX & UI Design",
      agensiUrl: siteConfig.agensiPackUrls.uiStudio,
      summary:
        "Make your AI design bespoke websites and apps that never look AI-generated — with custom design systems, interactive preview mockups, and automated mobile-to-desktop visual QA.",
      highlights: [
        "Calibrates visual identity across 8 curated design directions and Light/Dark tokens.",
        "Produces interactive HTML preview mockups and plain-English microcopy rules.",
        "Checks contrast math, tap targets, overflow, and usability rules across viewports.",
      ],
      audience: "Frontend engineers, indie makers, and designers building polished interfaces.",
      tags: ["design-system", "mockups", "visual-qa", "wcag", "tailwind"],
    },
    {
      id: "full-team-builder",
      title: "Full-Team AI Software Builder: Specs, UI, Code & QA Gates",
      priceLabel: "$9.99",
      priceUsd: 9.99,
      pricingModel: "one-time",
      version: "v2.2.0",
      fileCount: 68,
      funnelRole: "03 · Flagship End-to-End Workflow",
      category: "Agents & Orchestration",
      secondaryCategory: "Code Quality & Review",
      agensiUrl: siteConfig.agensiPackUrls.fullTeamBuilder,
      summary:
        "Turn your AI coding agent into a coordinated 7-role software team — from rough idea and clickable UI mockups to tested code, security audit, and a verified pull request.",
      highlights: [
        "Pauses at a human approval gate so you review scope, flowchart, mockups, and cost tier.",
        "Routes routine steps to faster models and security or architecture to top models.",
        "Runs independent QA and Security audits before unlocking automated Pull Requests.",
      ],
      audience: "Engineers and technical Product Owners shipping full features end to end.",
      tags: ["orchestration", "tdd", "qa", "secops", "release"],
    },
    {
      id: "production-stacks",
      title: "Production Stack Playbooks: TS, Python, Go, SQL, DevOps & AI",
      priceLabel: "$5",
      priceUsd: 5,
      pricingModel: "one-time",
      version: "v2.2.0",
      fileCount: 42,
      funnelRole: "04 · 10-in-1 Auto-Detecting Stack Pack",
      category: "APIs & Backend",
      secondaryCategory: "DevOps & Cloud",
      agensiUrl: siteConfig.agensiPackUrls.productionStacks,
      summary:
        "Upgrade your AI coding agent with senior-level architecture, security, and testing rules across 10 production stacks — auto-detects your project and loads only what you need.",
      highlights: [
        "Auto-detects repo tools and loads only the 1-2 relevant playbooks to avoid context bloat.",
        "Pairs architecture rules with matching automated testing and security checklists.",
        "Covers web, backend APIs, relational databases, DevOps, PWAs, and AI/MCP apps.",
      ],
      audience: "Teams working across TypeScript, Python, Go, SQL, cloud infra, and AI stacks.",
      tags: ["typescript", "python", "go", "postgres", "devops", "mcp"],
    },
  ],
  productionStacks: [
    {
      id: "typescript-react-nextjs",
      name: "TypeScript, React & Next.js",
      category: "Frontend & Web",
      shortSummary:
        "App Router boundaries, strict Zod validation, server/client separation, Vitest unit tests, and Playwright E2E checks.",
      capabilities: [
        "Feature-sliced App Router structure",
        "Strict Zod input/output contracts",
        "Vitest, RTL & Playwright E2E coverage",
      ],
      tags: ["typescript", "react", "nextjs", "zod", "playwright"],
    },
    {
      id: "python-fastapi",
      name: "Python & FastAPI",
      category: "Backend & APIs",
      shortSummary:
        "Python 3.12+ services with Pydantic v2 contracts, async database layers, uv/ruff/mypy hygiene, and pytest integration tests.",
      capabilities: [
        "Pydantic v2 schema validation",
        "Async dependency injection & DB sessions",
        "uv, ruff, mypy & pytest verification",
      ],
      tags: ["python", "fastapi", "pydantic", "pytest", "mypy"],
    },
    {
      id: "nodejs-apis-queues",
      name: "Node.js APIs & Queues",
      category: "Backend & APIs",
      shortSummary:
        "Modular monoliths, background workers, transactional outboxes, and contract tests across NestJS, Fastify, Hono, or Express.",
      capabilities: [
        "Modular API boundaries & error envelopes",
        "Idempotent queue workers & outbox pattern",
        "HTTP contract & worker integration tests",
      ],
      tags: ["nodejs", "queues", "workers", "nestjs", "fastify", "hono"],
    },
    {
      id: "go-services",
      name: "Go Services (1.24+)",
      category: "Backend & APIs",
      shortSummary:
        "Idiomatic error wrapping, bounded errgroup concurrency, graceful shutdown, redacted slog output, and race-detected tests.",
      capabilities: [
        "Context deadlines & errgroup concurrency",
        "Structured slog with PII redaction",
        "Table-driven tests with go test -race",
      ],
      tags: ["go", "golang", "concurrency", "slog", "http"],
    },
    {
      id: "postgresql-rls",
      name: "PostgreSQL & Row-Level Security (RLS)",
      category: "Databases",
      shortSummary:
        "Multi-tenant RLS policies, zero-downtime expand/contract DDL, lock timeouts, pooling guards, and cross-tenant isolation tests.",
      capabilities: [
        "Multi-tenant Row-Level Security boundaries",
        "Zero-downtime DDL & concurrent indexing",
        "Cross-tenant leakage & query plan tests",
      ],
      tags: ["postgres", "postgresql", "sql", "rls", "migrations"],
    },
    {
      id: "drizzle-sqlite-turso",
      name: "Drizzle ORM, SQLite & Turso",
      category: "Databases",
      shortSummary:
        "Clean local SQLite and LibSQL schemas, safe WAL pragmas, transaction rollback suites, and ownership-boundary checks.",
      capabilities: [
        "Typed Drizzle schemas & WAL pragmas",
        "Isolated transaction rollback tests",
        "Local SQLite & Turso LibSQL parity",
      ],
      tags: ["drizzle", "sqlite", "turso", "libsql", "orm"],
    },
    {
      id: "openapi-graphql-webhooks",
      name: "OpenAPI, GraphQL & Webhooks",
      category: "Backend & APIs",
      shortSummary:
        "Schema-first API specs, RFC 9457 error envelopes, idempotency keys, HMAC-SHA256 webhooks, and breaking-change diffing.",
      capabilities: [
        "OpenAPI 3.1 & RFC 9457 Problem Details",
        "HMAC-SHA256 webhook replay protection",
        "Idempotency-Key & 429 Retry-After tests",
      ],
      tags: ["openapi", "graphql", "webhooks", "hmac", "idempotency"],
    },
    {
      id: "docker-cicd-terraform-k8s",
      name: "Docker, CI/CD, Terraform & Kubernetes",
      category: "DevOps & Cloud",
      shortSummary:
        "Hardened minimal containers, SHA-pinned GitHub Actions pipelines, least-privilege IaC modules, and safe health probes.",
      capabilities: [
        "Multi-stage non-root Dockerfiles",
        "SHA-pinned GitHub Actions CI/CD",
        "Terraform/OpenTofu & K8s probes",
      ],
      tags: ["docker", "cicd", "terraform", "kubernetes", "k8s"],
    },
    {
      id: "mobile-first-pwas-web-push",
      name: "Mobile-First PWAs & Web Push",
      category: "Frontend & Web",
      shortSummary:
        "Installable manifests, iOS Safari standalone ergonomics, wall-clock timer resilience, safe service worker caches, and VAPID Push.",
      capabilities: [
        "iOS Safari safe-area & standalone polish",
        "Wall-clock background timer resilience",
        "Service Worker caching & VAPID Web Push",
      ],
      tags: ["pwa", "safari", "service-worker", "web-push", "mobile"],
    },
    {
      id: "ai-rag-mcp-guardrails",
      name: "AI Engineering, RAG & MCP Guardrails",
      category: "AI & Guardrails",
      shortSummary:
        "Structured LLM workflows, access-controlled retrieval pipelines, MCP server tools, deterministic evals, and prompt-injection checks.",
      capabilities: [
        "Structured output & tool-calling guardrails",
        "Access-controlled RAG & MCP servers",
        "Deterministic evals & injection defense",
      ],
      tags: ["ai", "llm", "rag", "mcp", "evals"],
    },
  ],
  plates: [
    {
      id: "overview",
      plateNumber: "01",
      title: "Executive Overview: 4 Steps, 4 Packs & 3 Pillars",
      caption:
        "4 Steps, 4 Packs & 3 Pillars — high-level map of the v2.2.0 portfolio from Plan & Design and Human Approval Gate through Build & Double-Check and Verify & Ship Safely.",
      src: "/assets/generated/agensi-plate-overview.png",
      width: 2400,
      height: 1680,
      alt: "Plate 01: Executive Overview showing the 4 steps (Plan & Design First, Human Approval Gate, Build & Double-Check, Verify & Ship Safely), 4 modular Agensi packs, smart AI cost control, and 6 supported AI coding tools.",
    },
    {
      id: "ecosystem",
      plateNumber: "02",
      title: "Ecosystem Map: Your Idea → 4 Skill Packs → Ship-Ready App",
      caption:
        "Your Idea → 4 Skill Packs → Ship-Ready App — how 4 smart modes, 6 AI tools, the 7-role team pack, and 10 auto-detecting stacks connect inside your repo.",
      src: "/assets/generated/agensi-plate-ecosystem.png",
      width: 2400,
      height: 1920,
      alt: "Plate 02: Ecosystem Map linking 4 smart modes and 6 AI assistants through the Full-Team AI Software Builder, 10 auto-detecting Production Stack Playbooks, UI & App Designer Pro, and Free Build Spec pack into ready-to-merge code and documentation.",
    },
  ],
});
