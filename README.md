# about-phxphoenix

Static-first personal brand hub, Agensi Skills Portfolio (`v2.2.0`), SDLC Engine Showcase, and empty-ready Knowledge Base for Michał (`@phxphoenix`), Product Owner with 15+ years of experience at a Big Four audit company.

- **Repository**: [github.com/phxphoenix/about-me](https://github.com/phxphoenix/about-me)
- **Live Site (Vercel)**: `about-phxphoenix` (`https://about-phxphoenix.vercel.app`)
- **Agensi Creator Hub**: [agensi.io/creators/phxphoenix](https://agensi.io/creators/phxphoenix)

## Features

- **Home (`/`)**: Opening introduction, At a Glance summary, certifications (`PSPO`, `PSM`) and public profiles, 4 portfolio pillars, and AI-Enhanced Product Owner overview framed by a panoramic malachite-agate banner.
- **Agensi Skills Portfolio (`/skills`)**: 4 live Agensi `v2.2.0` skill packs (`34` playbooks), interactive 10-stack category and keyword filter with resettable empty state, 7+1 AI roles roster, and Plates 01–02 with accessible Lightbox zoom.
- **SDLC Engine (`/sdlc`)**: 8-stage autonomous engineering workflow, 4 adaptive tracks, `T0`–`T3` capability/effort routing and `Critic >= Author` verification floors, Plate 03 Lightbox, and `"Built with this SDLC"` meta-showcase.
- **Knowledge Base (`/knowledge`)**: Technical reference notes for `Python`, `Terminal`, `SQL`, and `IT Security` with sub-topic tabs, instant live `Search Information` filtering, safe JSX-tokenized `<CodeBlock>` slabs (zero `dangerouslySetInnerHTML`), and 1-click clipboard copy.
- **Swiss Editorial Design & Security**: OKLCH Light/Dark theme toggle, WCAG 2.1 AA accessibility (`390x844`, `768x1024`, `1440x900`), strict CSP and HTTP security headers (`next.config.ts`), and automated privacy/outbound-link guardrails.

## Local Development & Verification

> **Windows PowerShell Note**: `npm.ps1` may be blocked by local execution policy on Windows workstations. Use `npm.cmd` and `npx.cmd` in PowerShell (Linux/macOS/CI use standard `npm` and `npx`).

```powershell
# Install dependencies
npm.cmd ci

# Run local development server
npm.cmd run dev

# Typecheck & lint
npm.cmd run typecheck
npm.cmd run lint

# Run unit, component, and privacy/security guard tests (Vitest)
npm.cmd run test

# Build production bundle & start local production server
npm.cmd run build
npm.cmd run start

# Run end-to-end, responsive visual, and @axe-core WCAG 2.1 AA tests (Playwright)
npm.cmd run test:e2e
```

## Authoring Knowledge Base Notes

Every Knowledge Base topic is backed by a typed local module in `src/data/knowledge/` (`python.ts`, `terminal.ts`, `sql.ts`, `it-security.ts`) validated at load time by Zod (`KnowledgeTopicSchema`).

See [src/data/knowledge/README.md](src/data/knowledge/README.md) for the step-by-step guide to adding new notes or sub-topics without editing any React components.

## Vercel Deployment

The project deploys to Vercel (`about-phxphoenix`) from `https://github.com/phxphoenix/about-me` using Next.js default build output (`next build`, without `output: "export"`). Keeping default Next.js output ensures `headers()` in `next.config.ts` enforces `Content-Security-Policy` (including `upgrade-insecure-requests` when `VERCEL=1`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy` identically in production and local `next start`.
