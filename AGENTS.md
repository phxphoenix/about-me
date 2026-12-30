# Project Instructions — `about-phxphoenix` (`about-me`)

## Overview
Static-first personal brand hub, Agensi Skills Portfolio (`v2.2.0`), SDLC Engine Showcase, and empty-ready Knowledge Base for Michał (`@phxphoenix`). Deployed on Vercel (`about-phxphoenix`) from `https://github.com/phxphoenix/about-me`.

## Canonical Commands
> **Windows PowerShell Note**: `npm.ps1` is blocked by execution policy on local Windows workstations. Use `npm.cmd` and `npx.cmd` in PowerShell (Linux/CI uses standard `npm` / `npx`).

- **Install**: `npm.cmd ci`
- **Dev server**: `npm.cmd run dev`
- **Typecheck**: `npm.cmd run typecheck` (`tsc --noEmit`)
- **Lint**: `npm.cmd run lint` (`eslint .`)
- **Unit & component tests**: `npm.cmd run test` (`vitest run`)
- **Production build**: `npm.cmd run build` (must statically pre-render `/`, `/skills`, `/sdlc`, `/knowledge`)
- **Local production server**: `npm.cmd run start`
- **E2E, visual & a11y tests**: `npm.cmd run test:e2e` (`playwright test`)

## Architectural Invariants
1. **Static Pre-Rendering Without `output: "export"`**: Keep default Next.js build output so `headers()` in `next.config.ts` enforce CSP and security headers identically on local `next start` and Vercel.
2. **Feature-Sliced Layout**: Keep `src/app/` routes thin. Domain modules live under `src/features/{home,skills,sdlc,knowledge}/`, shared Zod contracts under `src/contracts/`, typed local data under `src/data/`, and design-system shell/primitives under `src/components/{layout,ui}/`.
3. **Zero `dangerouslySetInnerHTML`**: All code/formula rendering uses typed `CodeToken[]` JSX spans inside `<CodeBlock>`. Never use `innerHTML`, `outerHTML`, `eval`, `new Function`, or raw HTML syntax highlighters.
4. **Design Token Discipline (`docs/design/DESIGN.md`)**: Consume semantic CSS tokens (`--ui-*`) bridged via Tailwind CSS v4 `@theme inline` in `src/app/globals.css`. Do not scatter raw hex colors or generic Tailwind palette classes (`bg-slate-*`, `text-blue-*`, etc.) in components. Preserve `>= 44x44px` touch targets, `>= 16px` input font size, Light/Dark contrast parity, and visible `:focus-visible` outlines.
5. **Strict Privacy & Outbound URL Boundaries**:
   - Generalize the employer strictly as **"a Big Four audit company"** — never commit or render the real employer name.
   - Zero personal email addresses, phone numbers, `mailto:`/`tel:` links, or CV GDPR clauses.
   - Never link to or reference any private repository. Canonical public destinations are centralized in `src/lib/site-config.ts`.
   - All external links MUST go through `<ExternalLink>` (`https://` guard, `target="_blank"`, `rel="noopener noreferrer"`).
6. **Local Static Visual Assets**: Serve the panoramic hero banner and harmonized architectural plates exclusively from `public/assets/generated/` with explicit `width` and `height` attributes. Never hotlink external images or CDNs.
7. **Navigation & Copy Hygiene**: Label `/` strictly as **`Home`** (never `"Hero Hub"`). Follow Copy Guardian plain-English tone — zero `Lorem ipsum` or generic AI marketing clichés.
