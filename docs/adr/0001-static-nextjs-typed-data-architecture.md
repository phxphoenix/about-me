# ADR-0001: Static-First Next.js App Router, Typed Local Data & OKLCH Design Tokens

- **Status**: Accepted
- **Date**: 2026-12-28
- **Last Updated**: 2026-12-30 (synced with harmonized architectural plates and `<ImageLightbox>` client island)
- **Related Spec**: `docs/specs/about-me.md`

## Context
The `about-me` hub (`about-phxphoenix` on Vercel, sourced from `https://github.com/phxphoenix/about-me`) serves four public, read-only modules (`Home`, `Skills Portfolio`, `SDLC Engine`, and `Knowledge Base`) with zero authentication, zero runtime database, and zero backend CMS. At the same time, the application must:
1. Statically pre-render all four routes for fast delivery, strong SEO, and minimal client JavaScript.
2. Serve strict HTTP security headers (Content Security Policy, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`) from both production Vercel hosting and local `next start` verification runs.
3. Let the maintainer (`@phxphoenix`) expand the Knowledge Base by editing clean, isolated data files without touching React UI components.
4. Support calibrated Light (default) and Dark theme polarity (`docs/design/DESIGN.md`, `swiss-editorial-light` archetype, `themeMode: "toggle"`) with zero hardcoded palette leaks.

## Decision
1. **Next.js App Router Static Pre-Rendering (without `output: "export"`)**:
   - Use Next.js App Router with TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`) targeting Vercel (`about-phxphoenix`).
   - Do **not** set `output: "export"` in `next.config.ts`. All four routes (`/`, `/skills`, `/sdlc`, `/knowledge`) remain statically pre-rendered (`○ Static` during `next build`) because they use zero dynamic request APIs (`cookies()`, `headers()`, `noStore`). Keeping the default build output allows `next.config.ts` `headers()` to be enforced natively by both Vercel and local `next start` Playwright verification.
2. **Feature-Sliced Architecture with Shared Zod Contracts**:
   - Define shared TypeScript/Zod contracts under `src/contracts/` (`site.ts`, `profile.ts`, `skills.ts`, `sdlc.ts`, `knowledge.ts`, `code-token.ts`) before Wave 2 feature slices begin.
   - Isolate vertical features under `src/features/{home,skills,sdlc,knowledge}/` so Server Components stay thin in `src/app/` and `'use client'` is pushed strictly to interactive leaves (theme toggle, mobile nav, Skills 10-stack filter, architectural plate Lightbox dialogs, Knowledge Base tabs/search/copy).
3. **Per-Topic Typed Local Data Modules (`src/data/knowledge/*.ts`)**:
   - Store Knowledge Base notes in separate TypeScript modules: `python.ts`, `terminal.ts`, `sql.ts`, and `security.ts`, aggregated and validated by `src/data/knowledge/index.ts` via Zod at import/test time.
   - Store `profile.ts`, `skills.ts`, and `sdlc.ts` as adjacent typed modules under `src/data/`.
   - Authoring new notes requires appending a valid `KnowledgeEntry` object in one topic file; `src/features/knowledge/` renders and live-filters it automatically with zero UI edits.
4. **Tailwind CSS v4 `@theme inline` + OKLCH Semantic Token Bridge**:
   - Author `:root` / `[data-theme="light"]` and `[data-theme="dark"]` OKLCH surface/text/mineral-accent tokens (with WCAG 2.1 AA hex fallbacks) in `src/app/globals.css`, bridged via Tailwind CSS v4 `@theme inline`.
   - Load expressive display, body, and monospace fonts via `next/font/google` so font files are self-hosted at build time (zero runtime requests to external font CDNs).
   - Serve the bespoke panoramic hero banner locally from `public/assets/generated/malachite-agate-banner.jpg` (`1344x756`, 16:9) and the three harmonized architectural plates locally from `public/assets/generated/agensi-plate-{overview,ecosystem,workflow}.png` (explicit `width`/`height` to prevent CLS, opened full-resolution via the accessible `<ImageLightbox>` primitive).

## Alternatives Considered
1. **Static Export (`output: "export"`) + Hosting-Only Headers**:
   - *Pros*: Pure static folder deployable to any object host.
   - *Cons*: Next.js ignores `headers()` in `next.config.ts`, breaking header parity between local `next start` QA checks and Vercel unless duplicated across external configs.
   - *Why rejected*: Vercel is the confirmed deployment target; default Next.js static pre-rendering gives identical static speed while enforcing headers uniformly in both environments.
2. **MDX Files / Contentlayer / Headless CMS**:
   - *Pros*: Rich prose authoring experience for long-form blogs.
   - *Cons*: Introduces heavy parser plugins, MDX compilation risks, or external CMS/network dependencies that widen the XSS/CSP surface and violate the minimal, empty-ready reference-card anatomy.
   - *Why rejected*: Structured `KnowledgeEntry` TypeScript arrays give compile-time autocomplete, Zod validation, and deterministic safe tokenization with zero runtime dependencies.
3. **Database-Backed Knowledge Base (Postgres / SQLite)**:
   - *Pros*: Runtime admin UI editing.
   - *Cons*: Explicitly out of scope for v1; adds hosting complexity, auth surface, migrations, and operational cost for a personal read-only site.
   - *Why rejected*: Git-versioned typed data modules fit the maintainer workflow cleanly and deploy atomically with every PR.

## Consequences
- **Positive**: Ultra-fast static HTML/RSC routes, minimal dependency footprint, zero runtime backend failures, effortless type-checked content authoring, and unified security headers locally and on Vercel.
- **Trade-offs & Risks**: Content updates require a Git commit and Vercel redeploy (acceptable for a single maintainer). Client-side live search operates over bundled topic data; if the Knowledge Base grows to thousands of entries in future versions, per-topic lazy splitting or a lightweight prebuilt search index can be added without altering entry schemas.
- **Compliance / Guardrails**:
  - `npm.cmd run build` (Windows PowerShell note) must show `/`, `/skills`, `/sdlc`, and `/knowledge` as statically pre-rendered.
  - `validate-design-contract.mjs` and `audit-ui-craft.mjs` run after `DESIGN.md` authoring, Wave 1 (`S1`), and UI feature verification.
  - Vitest unit tests validate every `src/data/**` module against `src/contracts/**` Zod schemas (including AC-9 extensibility).
