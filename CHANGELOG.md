# Changelog

All notable changes to `about-phxphoenix` (`github.com/phxphoenix/about-me`) are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-12-30

### Added

- **SQL 3-Dialect Architecture (`/knowledge`)**: Split the `SQL` topic into `SQLite` (default), `Postgres SQL`, and `MySQL` dialect tabs, with optional Level-3 segmented curriculum tracks (`Fundamentals` default, `Beyond the Basics`) on `SQLite` and zero-UI-edit extensibility for future dialect notes.
- **Curated SQLite Curriculum (`65` entries)**: Authored `42` entries in `SQLite` -> `Fundamentals` (`src/data/knowledge/sql/sqlite-fundamentals.ts`) and `23` entries in `SQLite` -> `Beyond the Basics` (`src/data/knowledge/sql/sqlite-beyond-basics.ts`), while keeping `Postgres SQL` and `MySQL` empty-ready (`"Ready for future notes"`).
- **Rich Multi-Block Rendering & Universal Copy**: Extended `KnowledgeTopicSchema` (`src/contracts/knowledge.ts`) and `KnowledgeEntryCard` to support `paragraph`, `subheading`, `list`, `table` (horizontally scrollable with `<th scope="col">`), and `code` blocks with safe inline code/bold JSX pills (zero `dangerouslySetInnerHTML`) and a `>= 44x44px` top-right `Copy` button on every `<CodeBlock>`.
- **Expanded SQL Tokenization & Full-Content Live Search**: Extended linear-time SQL keyword/operator tokenization in `src/lib/code-tokenizer.ts` and updated `filterKnowledgeEntries` (`src/features/knowledge/lib/filter-entries.ts`) to search across rich content blocks, legacy fields, and tags with accessible `aria-live` status updates and 1-click `Clear search`.
- **Specification, ADR & Verification**: Added `docs/specs/sql-knowledge-dialects.md`, `docs/adr/0003-hierarchical-knowledge-tracks-and-rich-blocks.md`, expanded contract/data/UI unit tests (76 Vitest tests across 12 files), and Playwright E2E coverage (14 tests across `390x844`, `768x1024`, `1440x900` Light/Dark + `@axe-core/playwright`).

## [0.1.0] - 2026-12-30

### Added

- **Home (`/`)**: Personal hub for Michał (`@phxphoenix`) featuring the panoramic sliced malachite-agate mineral hero banner, 4-column At a Glance metrics, About Me & Certifications/Profiles rail (`PSPO`, `PSM`, GitHub, Agensi, LinkedIn), 2×2 Portfolio Pillars ledger, AI-Enhanced Product Owner overview, and route destination cards.
- **Agensi Skills Portfolio (`/skills`)**: 4-pack Agensi `v2.2.0` portfolio showcase (`34` playbooks, `10` production tech stacks, `7+1` AI roles, `6` supported AI tools), interactive 10-stack category and keyword explorer with resettable empty state, and matted architectural Plates 01–02 with accessible Lightbox zoom.
- **SDLC Engine Showcase (`/sdlc`)**: 8-stage core delivery workflow, 4 adaptive tracks, 7 core AI roles plus optional Skill Curator, `T0`–`T3` capability/effort routing with cost profiles and `Critic >= Author` verification floors, Plate 03 with Lightbox zoom, and the `"Built with this SDLC"` meta-showcase.
- **Empty-Ready Knowledge Base (`/knowledge`)**: 4 technical topics (`Python`, `Terminal`, `SQL`, `IT Security`) with sub-topic tabs, live instant `Search Information` filter directly below sub-topic tabs, safe JSX-tokenized `<CodeBlock>` slabs with inline pills (zero `dangerouslySetInnerHTML`), bullet notes, `Example:` blocks, 1-click `Copy` -> `Copied` feedback, empty-ready sub-topic/search states, and modular authoring guide (`src/data/knowledge/README.md`).
- **OKLCH Light/Dark Swiss Editorial Design System**: Warm archival limestone Light default paired with deep obsidian-serpentinite Dark mode via `docs/design/DESIGN.md` tokens, Tailwind CSS v4 `@theme inline`, FOUC-free `public/theme-init.js` bootstrap, `Newsreader` / `IBM Plex Sans` / `IBM Plex Mono` typography, `>= 44x44px` interactive targets, `>= 16px` inputs, and keyboard focus traps for `MobileNav` and `ImageLightbox`.
- **CSP, Security & SEO Foundation**: Static-first Next.js pre-rendering without `output: "export"`, strict `Content-Security-Policy` and HTTP security headers in `next.config.ts`, `<ExternalLink>` `https://` + `rel="noopener noreferrer"` guard, `robots.txt`, `sitemap.xml`, and bespoke `not-found.tsx`.
- **Automated Verification Suite**: 64 Vitest unit, component, contract, and zero-plaintext SHA-256 privacy/security guard tests across 11 test files, plus 13 Playwright E2E, multi-viewport visual (`390x844`, `768x1024`, `1440x900`), and `@axe-core/playwright` WCAG 2.1 AA accessibility tests.
