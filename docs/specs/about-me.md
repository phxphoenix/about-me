# Specification: About phxphoenix — Personal Brand, Skills & SDLC Hub

- **Slug**: `about-me`
- **Track**: `greenfield`
- **Context**: `greenfield`
- **Status**: `Approved`
- **Date**: `2026-12-28`
- **Last Revised**: `2026-12-30`
- **UI Surface Assessment**: `Visual UI In Scope: true`

---

## 1. Problem Statement & Goal

Michał (`@phxphoenix`) needs a clean, credible, static-first personal website (`about-phxphoenix` on Vercel, sourced from `https://github.com/phxphoenix/about-me`) that brings four professional threads into one cohesive experience:
1. **Personal & Product Owner profile** grounded in 15+ years at a Big Four audit company (~2,000 internal users across an enterprise web application portfolio, PSPO & PSM certified) combined with AI-enhanced Product Ownership and hands-on SQL, Python, and IT security curiosity.
2. **Skills Portfolio** showcasing the **4-product Agensi Skills Portfolio (`v2.2.0`)** (4 Ready Packs, 34 Playbooks, 10 Production Tech Stacks, 7 AI Roles + optional Skill Curator, across 6 AI Tools) in plain, human English with direct CTAs to each live Agensi pack URL, the `@phxphoenix` Agensi creator hub (`https://agensi.io/creators/phxphoenix`), and the public GitHub profile (`https://github.com/phxphoenix`), enriched with harmonized visual architecture plates.
3. **SDLC Engine Showcase** explaining the structured AI-assisted delivery workflow used to build software — including this very website — anchored by a harmonized end-to-end visual workflow plate with an accessible full-resolution Lightbox.
4. **Knowledge Base (Empty-Ready Reference Engine)** providing a fast, filterable, copy-ready reference UI for `Python`, `Terminal`, `SQL`, and `IT Security` so the stakeholder can add personal notes effortlessly in future iterations without touching UI code.

**Measurable Goal**: Ship a fast, WCAG 2.1 AA compliant, Light/Dark themed Next.js App Router site deployable to Vercel (`about-phxphoenix`) with 100% stakeholder-approved copy, zero employer/PII leaks, interactive filtering/search across the Skills Portfolio and Knowledge Base, and cleanly separated local content data files ready for incremental authoring.

---

## 2. Scope Boundaries

### In Scope
- **Global App Shell & Navigation**:
  - Top-level navigation across the 4 core modules (`Home`, `Skills Portfolio`, `SDLC Engine`, `Knowledge Base`), responsive mobile menu, Light/Dark theme toggle with persisted preference, and footer with public outbound links (GitHub `https://github.com/phxphoenix`, Agensi `https://agensi.io/creators/phxphoenix`, LinkedIn `https://www.linkedin.com/in/micha%C5%82-pasikowski-56b691171/`).
- **Module 1 — Home (`/` — explicitly titled `Home`, never "Hero Hub")**:
  - Verbatim stakeholder-approved Opening Intro, 4-paragraph About Me narrative, and At a Glance highlights (with the 4th highlight reflecting `4 Agensi packs · 34 playbooks` — `@phxphoenix` AI Software Team portfolio; see Section 4.1).
  - Career & Product Ownership craft overview: the 4 enterprise portfolio pillars (Time Allocation & Billing, Operational Competencies & Quality Certification, Chinese Wall Compliance Restrictions, Employee Onboarding & Verification), certifications (`PSPO`, `PSM`), and AI-enhanced PO workflow overview.
  - Quick navigation cards into `Skills Portfolio`, `SDLC Engine Showcase`, and `Knowledge Base`.
  - Direct public profile links: GitHub (`https://github.com/phxphoenix`), Agensi (`https://agensi.io/creators/phxphoenix`), and LinkedIn (`https://www.linkedin.com/in/micha%C5%82-pasikowski-56b691171/`).
- **Module 2 — Skills Portfolio (`/skills`)**:
  - Showcase of the **4-Product Agensi Skills Portfolio (`v2.2.0`)**:
    - Portfolio Summary Counters: **4 Ready Packs · 34 Playbooks · 10 Tech Stacks · 7 AI Roles (+ optional Skill Curator) · 6 AI Tools** (`Claude Code`, `Cursor`, `Codex CLI`, `Antigravity`, `Windsurf`, `VS Code Copilot`).
    - Exact **4 Live Agensi Packs** (1 Free lead magnet + 3 one-time paid packs: `$5`, `$9.99`, `$5`) with price, version (`v2.2.0`), file count, funnel role, categories, plain-English value summary, and direct outbound CTA linking to each pack's live Agensi URL.
  - Interactive **10 Production Tech Stacks** breakdown (powering *Production Stack Playbooks*, pack #4) with category filter controls, live keyword search, and a clear empty state with a 1-click reset/clear control when no stacks match.
  - Two contextual high-resolution **Visual Architecture Plates** harmonized to the site's *Archival Limestone + Deep Serpentinite + Mineral Malachite* palette:
    - `public/assets/generated/agensi-plate-overview.png` (*Plate 01 — Executive Overview: 4 Steps, 4 Packs & 3 Pillars*)
    - `public/assets/generated/agensi-plate-ecosystem.png` (*Plate 02 — Ecosystem Map: Your Idea → 4 Skill Packs → Ship-Ready App*)
  - Accessible **Lightbox** dialog on every plate (click or keyboard activation opens full resolution; `Escape`, backdrop click, or `>= 44px` close button closes the dialog and restores focus to the trigger).
  - Direct outbound links to each live Agensi pack URL, the Agensi creator hub (`https://agensi.io/creators/phxphoenix`), and the public GitHub profile (`https://github.com/phxphoenix`). Never link to any private skills repository or any other private repository.
- **Module 3 — SDLC Engine Showcase (`/sdlc`)**:
  - Visual, human-readable end-to-end walkthrough of the SDLC workflow:
    1. Adaptive Tracks (`quick`, `debug`, `feature`, `greenfield`)
    2. Discovery & Testable Acceptance Criteria (`AC-*`)
    3. Hybrid Design Discovery & `DESIGN.md v2`
    4. Dynamic Skill Curation (4-way anti-bloat gap triage)
    5. Model-Aware Routing (`T0`–`T3`, effort lattice, `Critic >= Author` floor)
    6. Wave 1 Design Foundation + Parallel DAG TDD Coding
    7. Parallel QA & SecOps Verification Gates (functional, rendered visual craft, security)
    8. Universal Hard Hooks & Automated Release
  - Embedded contextual harmonized **Visual Architecture Plate**:
    - `public/assets/generated/agensi-plate-workflow.png` (*Plate 03 — How Your AI Software Team Works: End-to-End Workflow*) supporting the same full-resolution accessible **Lightbox** dialog (`Escape`, backdrop click, `>= 44px` close button, focus restored to trigger).
  - Dedicated **"Built with this SDLC"** meta-showcase section explaining that this website itself (`https://github.com/phxphoenix/about-me`) was specified, designed, verified, and shipped using the same process, with direct Agensi links to the flagship workflow pack and creator hub (`https://agensi.io/creators/phxphoenix`).
- **Module 4 — Knowledge Base (`/knowledge`) — Empty-Ready Reference Engine**:
  - 4 top-level topics: `Python`, `Terminal`, `SQL`, `IT Security`.
  - Sub-topic tabs inside each topic (e.g., `Fundamentals`, `Logic & Flow`; extensible per topic).
  - Live instant search input labeled `Search Information` positioned directly below the sub-topic tabs:
    - Typing filters visible formula blocks in real time; non-matching blocks immediately disappear.
    - Clearing the input immediately restores all entries for the active topic/sub-topic.
    - Non-matching queries display a clean empty state with a 1-click "Clear search" control.
  - Entry visual anatomy:
    - Crisp horizontal dividers separating entries.
    - **Bold lead-in text** explaining the formula/command/concept.
    - Monospace syntax-highlighted formula/code block using a safe tokenized React renderer (supporting inline code pills such as `+`, `*`, flags/operators, and comments) with a 1-click **Copy** button and confirmation state (`Copied`).
    - Optional bulleted explanatory notes.
    - Optional `Example:` code/usage block.
  - **Minimal Seed Data Only**: Seed strictly **1–2 concise sample entries per topic** (up to 8 entries total across all 4 topics) so filtering, sub-tabs, syntax highlighting, and copy-to-clipboard are fully demonstrable and testable, while keeping the engine clean and ready for future stakeholder-authored notes.
  - **Authoring Ergonomics**: Clean, strictly typed local data files per topic (e.g., TypeScript/JSON modules) so adding new sub-topics or entries requires editing only data files without modifying React UI components.

### Out of Scope (Non-Goals)
- Writing a full educational textbook, multi-chapter curriculum, or exhaustive cheat sheet inside the Knowledge Base in v1.
- Backend database, user authentication, CMS admin panel, comments, contact form with email backend, or newsletter signup.
- Exposing private personal contact data (phone number, personal email address, home address, or recruitment GDPR clause), naming the stakeholder's employer directly, or linking to any private repository.
- Third-party analytics trackers or external CDN scripts that weaken Content Security Policy hygiene.
- Multi-language (Polish/English) UI switching in v1 — the entire public site is 100% natural, clear English.

### UI Surface Assessment
- **Visual UI In Scope**: `true`
- **Candidate UI Modules**:
  - `home` (`Home`)
  - `skills-portfolio` (`Skills Portfolio`)
  - `sdlc-showcase` (`SDLC Engine Showcase`)
  - `knowledge-base` (`Knowledge Base`)

---

## 3. Actors, Permissions & Security Boundaries

- **Public Visitor (Recruiter, Engineering Leader, Peer Product Owner, Developer, Learner)**:
  - Read-only anonymous access to all public pages (`/`, `/skills`, `/sdlc`, `/knowledge`).
  - Interactive client-side capabilities: theme switching (Light/Dark), navigating topics and sub-topics, live search/filtering, and copying code/formula snippets to the clipboard.
- **Content Maintainer (`@phxphoenix`)**:
  - Adds or edits Skills Portfolio items and Knowledge Base entries via local typed data files in Git and deploys via Vercel (`about-phxphoenix`).
- **Privacy & Security Boundaries**:
  - **Employer Anonymization (Hard Constraint)**: The real employer name MUST NEVER appear anywhere in source code, rendered pages, metadata, alt text, or sample data. Always generalize strictly as **"a Big Four audit company"**.
  - **PII Exclusion (Hard Constraint)**: Personal phone number, personal email address, and CV GDPR consent text MUST NEVER appear anywhere in the repository or rendered output.
  - **Private Repository Non-Disclosure (Hard Constraint)**: Never link to or reference any private skills repository or internal private repository anywhere on the public site, metadata, or data files. All pack CTAs MUST link directly to their live Agensi URLs, Agensi profile links MUST resolve to `https://agensi.io/creators/phxphoenix`, and public GitHub links MUST point strictly to `https://github.com/phxphoenix` (and `https://github.com/phxphoenix/about-me` where appropriate).
  - **XSS & CSP Hygiene**: Zero `dangerouslySetInnerHTML` for untrusted or dynamic strings. Syntax highlighting and inline code pills MUST use safe tokenized React rendering. All external links (`target="_blank"`) MUST include `rel="noopener noreferrer"`. Visual architecture plates MUST be served as local static assets under `public/assets/generated/` (no external image hotlinking). Security headers (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` / `frame-ancestors`) MUST be configured cleanly for static Vercel hosting.

---

## 4. User Journeys, Approved Copy & Functional Requirements

### 4.1 Stakeholder-Approved Home Copy (Verbatim — Must Be Preserved)

- **Page / Navigation Label**: `Home` (NEVER "Hero Hub").
- **Opening Intro**:
  > Hi, I'm Michał (@phxphoenix). Product Owner with 15+ years at a Big Four audit company, combining enterprise product leadership with AI-assisted workflows, reusable agent skills, and practical work with data, SQL, and Python.
- **About Me (4 Paragraphs)**:
  1. > I spent over 15 years growing inside a Big Four audit company — starting in financial statement verification before stepping into team leadership. While leading a team, I began combining management work with writing requirements, driving practical improvements for our business applications, and testing new changes. From there, I moved into a full-time Product Owner role. That path gave me a grounded view of how finance, compliance, and day-to-day operations actually work, which still shapes how I build software today.
  2. > Currently, I own an internal portfolio of enterprise web applications used by around 2,000 people. The products cover time allocation and billing, operational competencies and quality certification, compliance restrictions (Chinese Wall), and employee onboarding. As a certified PSPO and PSM, I work closely with Scrum development teams to turn complex business rules into clear, maintainable releases.
  3. > Alongside my day job, I focus on AI-enhanced Product Ownership and structured software delivery. Under @phxphoenix on GitHub and Agensi, I build reusable AI skills and a full SDLC workflow designed to keep quality and security built into every step. I also like staying close to the technical side — using SQL and Python to inspect data and application logs, and steadily diving deeper into IT security.
  4. > This site brings those threads together: a look at my work, my skill portfolio, the SDLC process behind this very website, and a growing reference base of practical notes I share as a bonus.
- **At a Glance Highlights**:
  - `15+ years in a Big Four audit company`
  - `~2,000 users across the enterprise app portfolio`
  - `PSPO & PSM certified Product Owner`
  - `4 Agensi packs · 34 playbooks` — `@phxphoenix` AI Software Team portfolio

### 4.2 Primary Functional Flows

1. **Home Exploration Flow (`/`):**
   - Visitor lands on `Home`, reads the Opening Intro, At a Glance highlights (including `4 Agensi packs · 34 playbooks`), and 4-paragraph About Me narrative, scans the Enterprise Portfolio Pillars & Certifications (`PSPO`, `PSM`), and clicks directly into `Skills Portfolio`, `SDLC Engine`, `Knowledge Base`, or outbound GitHub (`https://github.com/phxphoenix`), Agensi (`https://agensi.io/creators/phxphoenix`), and LinkedIn profiles.
2. **Skills Portfolio Discovery & Plate Inspection Flow (`/skills`):**
   - Visitor views the Agensi `v2.2.0` portfolio summary counters (`4 Ready Packs · 34 Playbooks · 10 Tech Stacks · 7 AI Roles (+ optional Skill Curator) · 6 AI Tools`), scans the 4 live Agensi packs (Free lead magnet through flagship `$9.99` full-team workflow and `$5` specialized packs), and clicks any pack CTA to open its live Agensi product page (or opens the `@phxphoenix` Agensi creator hub / public GitHub profile).
   - Visitor inspects embedded harmonized Plates 01 (*Executive Overview*) and 02 (*Ecosystem Map*) and clicks or keyboard-activates either plate to view it full-resolution inside an accessible Lightbox (`Escape`, backdrop click, or `>= 44px` close button closes and restores focus).
   - Visitor explores the interactive **10 Production Tech Stacks** breakdown, filtering by stack category and/or typing a keyword (e.g., `postgres`, `fastapi`, `mcp`) to narrow the visible stacks in real time; a non-matching query shows a clear empty state with a 1-click reset/clear control that restores all 10 stacks.
3. **SDLC Engine Walkthrough & Workflow Plate Flow (`/sdlc`):**
   - Visitor follows the visual step-by-step SDLC pipeline across all 8 core stages from Adaptive Tracks and Discovery through Hybrid Design Discovery, Skill Curation, Model-Aware Routing, Wave 1 + Parallel DAG Coding, Parallel QA & SecOps Gates, and Hard-Hooked Release.
   - Visitor views embedded harmonized Plate 03 (*How Your AI Software Team Works: End-to-End Workflow*) and can open it full-resolution in the accessible Lightbox (`Escape`, backdrop click, `>= 44px` close button, focus restored).
   - Visitor reads the "Built with this SDLC" meta-showcase card connecting the process directly to this site (`https://github.com/phxphoenix/about-me`) and clicks through to the flagship workflow pack on Agensi or `@phxphoenix` creator hub.
4. **Knowledge Base Lookup & Copy Flow (`/knowledge`):**
   - Visitor selects one of the 4 topics (`Python`, `Terminal`, `SQL`, `IT Security`), chooses a sub-topic tab (e.g., `Fundamentals` or `Logic & Flow`), and types a query into the `Search Information` input located directly beneath the sub-tabs.
   - Matching formula blocks stay visible with crisp horizontal dividers, bold lead-in text, tokenized syntax-highlighted code/formula box (with inline code pills and comments), optional bullet notes, and optional `Example:` block; non-matching blocks vanish immediately.
   - Visitor clicks **Copy** on a formula block to copy the raw snippet to the clipboard and sees clear visual confirmation (`Copied`).
   - If no entries match the query, a clean empty state appears with a **Clear search** button that restores all entries in the active view.
5. **Theme & Responsive Navigation Flow (Global):**
   - Visitor toggles between Light and Dark mode from the header; preference persists across reloads without unreadable contrast in either mode.
   - On mobile (`390x844`), visitor opens the mobile navigation menu to switch between all 4 modules without horizontal scroll or clipped text.

### 4.3 Skills Portfolio Dataset Requirements (4-Product Agensi Portfolio `v2.2.0`)

- **Canonical Public Links**:
  - Agensi Creator Hub: `https://agensi.io/creators/phxphoenix`
  - Public GitHub Profile: `https://github.com/phxphoenix` (and public site repo `https://github.com/phxphoenix/about-me` where appropriate)
  - **Forbidden**: NEVER link to any private skills repository or any other internal private repository.
- **Portfolio Summary Counters**:
  - **4 Ready Packs** · **34 Playbooks** · **10 Tech Stacks** · **7 AI Roles (+ optional Skill Curator)** · **6 AI Tools** (`Claude Code`, `Cursor`, `Codex CLI`, `Antigravity`, `Windsurf`, `VS Code Copilot`).
- **Exact 4 Live Agensi Packs (`v2.2.0`)**:
  1. **App Idea to Build Spec: Scope, Acceptance Tests & Tech Plan**
     - Price: **Free** | Version: `v2.2.0` | Files: `7 files`
     - Funnel Role: *Start Here / Free Lead Magnet*
     - Categories: `Product Management` / `Technical Documentation`
     - URL: `https://agensi.io/skills/app-idea-to-build-spec-scope-acceptance-tests-tech-plan`
     - Summary: *"Turn a rough app or feature idea into a clear build plan, testable rules, and documented technical choices before your AI writes a single line of code."*
  2. **UI & App Designer Pro: Design Systems, Mockups & Visual QA**
     - Price: **$5** one-time | Version: `v2.2.0` | Files: `18 files`
     - Funnel Role: *Flagship UI Studio*
     - Categories: `Frontend & Web Apps` / `UX & UI Design`
     - URL: `https://agensi.io/skills/ui-app-designer-pro-design-systems-mockups-visual-qa`
     - Summary: *"Make your AI design bespoke websites and apps that never look AI-generated — with custom design systems, interactive preview mockups, and automated mobile-to-desktop visual QA."*
  3. **Full-Team AI Software Builder: Specs, UI, Code & QA Gates**
     - Price: **$9.99** one-time | Version: `v2.2.0` | Files: `68 files`
     - Funnel Role: *Flagship End-to-End Workflow*
     - Categories: `Agents & Orchestration` / `Code Quality & Review`
     - URL: `https://agensi.io/skills/full-team-ai-software-builder-specs-ui-code-qa-gates`
     - Summary: *"Turn your AI coding agent into a coordinated 7-role software team — from rough idea and clickable UI mockups to tested code, security audit, and a verified pull request."*
  4. **Production Stack Playbooks: TS, Python, Go, SQL, DevOps & AI**
     - Price: **$5** one-time | Version: `v2.2.0` | Files: `42 files`
     - Funnel Role: *10-in-1 Auto-Detecting Stack Pack*
     - Categories: `APIs & Backend` / `DevOps & Cloud`
     - URL: `https://agensi.io/skills/production-stack-playbooks-ts-python-go-sql-devops-ai`
     - Summary: *"Upgrade your AI coding agent with senior-level architecture, security, and testing rules across 10 production stacks — auto-detects your project and loads only what you need."*
- **Included 10 Production Tech Stacks (Interactive Filterable & Searchable Breakdown on `/skills`)**:
  1. `TypeScript, React & Next.js`
  2. `Python & FastAPI`
  3. `Node.js APIs & Queues`
  4. `Go Services (1.24+)`
  5. `PostgreSQL & Row-Level Security (RLS)`
  6. `Drizzle ORM, SQLite & Turso`
  7. `OpenAPI, GraphQL & Webhooks`
  8. `Docker, CI/CD, Terraform & Kubernetes`
  9. `Mobile-First PWAs & Web Push`
  10. `AI Engineering, RAG & MCP Guardrails`

### 4.4 Contextual Visual Architecture Plates & Accessible Lightbox Requirements

Three high-resolution, less-technical architectural diagrams re-themed from Stitch (`Agensi v2 Accessible`) to harmonize 1:1 with the site's *Archival Limestone + Deep Serpentinite + Mineral Malachite* palette MUST be embedded as static local assets:
- **Plate 01** (`public/assets/generated/agensi-plate-overview.png`) — *Plate 01 — Executive Overview: 4 Steps, 4 Packs & 3 Pillars* → embedded on **`/skills`**
- **Plate 02** (`public/assets/generated/agensi-plate-ecosystem.png`) — *Plate 02 — Ecosystem Map: Your Idea → 4 Skill Packs → Ship-Ready App* → embedded on **`/skills`**
- **Plate 03** (`public/assets/generated/agensi-plate-workflow.png`) — *Plate 03 — How Your AI Software Team Works: End-to-End Workflow* → embedded on **`/sdlc`**

**Accessible Lightbox Contract (Required for Every Plate)**:
- Each plate is presented with a descriptive caption, alt text, and an interactive trigger button (clickable and keyboard-activatable via `Enter`/`Space`) that opens a full-resolution accessible Lightbox dialog (`role="dialog"`, `aria-modal="true"`, labelled by plate title).
- The Lightbox MUST close via:
  1. Pressing `Escape`,
  2. Clicking the backdrop outside the plate frame, or
  3. Activating a clearly labeled Close button with a minimum hit/touch target of **`>= 44x44px`**.
- Closing the Lightbox MUST deterministically restore keyboard focus to the exact plate trigger button that opened it.

---

## 5. Acceptance Criteria (Traceability Source)

- **AC-1 (Home Verbatim Copy & Brand Identity)**:
  Given a visitor loads `/`,
  When the page renders,
  Then the navigation and page identify the landing route as `Home` (never "Hero Hub"), display the exact stakeholder-approved Opening Intro, all 4 verbatim About Me paragraphs, all 4 At a Glance highlights (with the 4th reflecting `4 Agensi packs · 34 playbooks` — `@phxphoenix` AI Software Team portfolio), the 4 enterprise portfolio pillars, `PSPO`/`PSM` certifications, quick links to `/skills`, `/sdlc`, and `/knowledge`, and outbound links to GitHub (`https://github.com/phxphoenix`), Agensi (`https://agensi.io/creators/phxphoenix`), and LinkedIn (`https://www.linkedin.com/in/micha%C5%82-pasikowski-56b691171/`) with `rel="noopener noreferrer"`.

- **AC-2 (Privacy, Employer Anonymization & Private Repo Boundary)**:
  Given the entire built site, source data files, and HTML metadata,
  When inspected across all routes and static outputs,
  Then the stakeholder's real employer brand name, personal phone number, personal email address, CV GDPR clause, and any link or reference to any private skills repository appear **zero times**, and the employer is referenced strictly as "a Big Four audit company".

- **AC-3 (Skills Portfolio 4-Pack Agensi Catalog & Harmonized Plates 01–02 with Lightbox)**:
  Given a visitor navigates to `/skills`,
  When the page renders with default filters (`All` category, empty search),
  Then it displays the exact `v2.2.0` portfolio summary counters (`4 Ready Packs`, `34 Playbooks`, `10 Tech Stacks`, `7 AI Roles (+ optional Skill Curator)`, and `6 AI Tools`: `Claude Code`, `Cursor`, `Codex CLI`, `Antigravity`, `Windsurf`, `VS Code Copilot`), renders all 4 live Agensi packs with exact pricing (`Free`, `$5`, `$9.99`, `$5`), `v2.2.0` version, file counts (`7`, `18`, `68`, `42`), funnel roles, categories, plain-English summaries, and direct outbound CTAs linking to their live Agensi URLs (plus `https://agensi.io/creators/phxphoenix` and `https://github.com/phxphoenix` with `rel="noopener noreferrer"` and zero links to any private repository), displays all 10 Production Tech Stacks, and embeds harmonized Plates 01 (`public/assets/generated/agensi-plate-overview.png`) and 02 (`public/assets/generated/agensi-plate-ecosystem.png`), each opening a full-resolution accessible Lightbox dialog on click or keyboard activation that closes via `Escape`, backdrop click, or a `>= 44px` close button and restores focus to the trigger.

- **AC-4 (Skills Portfolio 10-Stack Filtering, Search & Empty State)**:
  Given a visitor is on `/skills` viewing the interactive 10 Production Tech Stacks breakdown,
  When they select a stack category filter and/or type a search query (e.g., `postgres`, `fastapi`, `mcp`),
  Then only matching stacks remain visible in real time; and when a non-matching query (e.g., `zzzz-nonexistent`) is entered, a clear empty state with a 1-click reset/clear control is displayed and clicking it restores all 10 Production Tech Stacks.

- **AC-5 (SDLC Engine Showcase Walkthrough, Harmonized Plate 03 with Lightbox & Meta-Showcase)**:
  Given a visitor navigates to `/sdlc`,
  When the page renders,
  Then it presents a clear, visual, human-readable walkthrough of all 8 core SDLC stages (Adaptive Tracks, Discovery & `AC-*`, Hybrid Design Discovery & `DESIGN.md v2`, Dynamic Skill Curation, Model-Aware `T0`–`T3` Routing, Wave 1 + Parallel DAG TDD Coding, Parallel QA + SecOps Gates, Universal Hard Hooks & Release), embeds harmonized Plate 03 (`public/assets/generated/agensi-plate-workflow.png` — *How Your AI Software Team Works: End-to-End Workflow*) with an accessible full-resolution Lightbox dialog (`Escape`, backdrop click, `>= 44px` close button, focus restored to trigger), and includes a dedicated "Built with this SDLC" meta-showcase section explaining how this site (`https://github.com/phxphoenix/about-me`) was built with the same workflow with direct Agensi links to the flagship workflow pack (`https://agensi.io/skills/full-team-ai-software-builder-specs-ui-code-qa-gates`) and creator hub (`https://agensi.io/creators/phxphoenix`).

- **AC-6 (Knowledge Base Topics, Sub-Topics & Seed Scope)**:
  Given a visitor navigates to `/knowledge`,
  When the page renders,
  Then all 4 top-level topics (`Python`, `Terminal`, `SQL`, `IT Security`) are selectable, each topic renders its sub-topic tabs (e.g., `Fundamentals`, `Logic & Flow`), and each topic contains strictly 1–2 concise sample entries (demonstrating the empty-ready architecture without shipping a full textbook).

- **AC-7 (Knowledge Base Live Instant Filtering & Empty State)**:
  Given a visitor is on `/knowledge` viewing a topic and sub-topic,
  When they type into the `Search Information` input placed directly below the sub-topic tabs,
  Then every formula block (bold lead-in + code/formula box + bullets + example) that does not match the query disappears immediately in real time; clearing the input immediately restores all entries for that sub-topic; and entering a query with zero matches displays a clean empty state with a 1-click "Clear search" button.

- **AC-8 (Knowledge Base Entry Anatomy, Safe Tokenized Rendering & Copy-to-Clipboard)**:
  Given any Knowledge Base entry is rendered on `/knowledge`,
  When the visitor views and interacts with it,
  Then entries are separated by crisp horizontal dividers, each entry renders a bold lead-in statement, a monospace syntax-highlighted formula/code block with safe React-tokenized pills/comments (zero `dangerouslySetInnerHTML`), optional bulleted notes, optional `Example:` block, and a 1-click Copy button that copies the snippet text to the clipboard and transitions to a `Copied` feedback state.

- **AC-9 (Knowledge Base Content Authoring Ergonomics)**:
  Given the Knowledge Base data architecture in the repository,
  When a maintainer adds a new valid entry object to a topic's local data file (verified by a unit/schema test),
  Then the new entry automatically appears under its topic/sub-topic and participates in `Search Information` live filtering without requiring any edits to React UI components.

- **AC-10 (Light/Dark Theme Parity, Responsive Layout & Accessibility)**:
  Given any of the 4 routes (`/`, `/skills`, `/sdlc`, `/knowledge`),
  When rendered in both Light and Dark themes across mobile (`390x844`), tablet (`768x1024`), and desktop (`1440x900`) viewports,
  Then there is zero horizontal overflow (`scrollWidth <= clientWidth`), all interactive controls (navigation, theme toggle, topic/sub-topic tabs, search inputs, copy buttons) are keyboard-accessible with visible focus indicators, and automated accessibility checks (`@axe-core`) report zero critical/serious WCAG 2.1 AA violations.

- **AC-11 (Static-First Build, SEO Metadata & Security Headers)**:
  Given the Next.js App Router production build (`npm run build`),
  When built and inspected,
  Then all 4 routes statically pre-render with zero TypeScript/ESLint/build errors, include accurate page `<title>`, `<meta name="description">`, and OpenGraph tags (`@phxphoenix` / `about-phxphoenix`), and configure strict security headers (CSP, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`) without breaking static rendering or clipboard functionality.

---

## 6. Data, Migration & Non-Functional Requirements

- **Stack & Deployment Target**:
  - Next.js (App Router) + TypeScript (strict mode) + Tailwind CSS v4.
  - Static-first architecture (no runtime database or backend API required).
  - Repository: `https://github.com/phxphoenix/about-me` -> Vercel project: `about-phxphoenix`.
- **Data / Content Architecture**:
  - Local, version-controlled, strictly typed data modules (e.g., `src/data/profile.ts`, `src/data/skills.ts`, `src/data/sdlc.ts`, `src/data/knowledge/{python,terminal,sql,security}.ts` with a shared schema/type contract) plus harmonized local visual architecture plates under `public/assets/generated/agensi-plate-{overview,ecosystem,workflow}.png`.
  - No database migrations required.
- **Visual Craft & Design Governance**:
  - Governed by `ui-design-craft` and durable `docs/design/DESIGN.md` (created during `DESIGN_DISCOVERY`).
  - Both Light and Dark modes supported cleanly with WCAG 2.1 AA contrast (`>= 4.5:1` for body text, `>= 3:1` for large text and UI controls).
  - Copy Guardian compliant: concise, human, plain English throughout.
- **Performance & Reliability**:
  - Static pre-rendering for all routes; minimal client JavaScript hydrated only for interactive islands (theme toggle, mobile nav, Skills 10-stack filter, Plate Lightbox dialogs, Knowledge Base tabs/search/copy).
  - Target Lighthouse Performance >= 95, Accessibility >= 95, Best Practices >= 95, SEO >= 95 on desktop & mobile.
- **Security & Privacy**:
  - Zero `dangerouslySetInnerHTML` for untrusted/dynamic input; tokenized React syntax highlighting for Knowledge Base code blocks.
  - Strict CSP and security headers via Next.js config / `vercel.json` (serving local plates under `img-src 'self' data:`).
  - Automated test or verification check asserting zero occurrences of forbidden PII, employer brand strings, or private repo links in built content/data.
- **Observability**:
  - Static site with zero PII collection; build-time verification via unit tests (Vitest + RTL), Playwright E2E + multi-viewport visual & `@axe-core` accessibility checks.

---

## 7. Open Questions

- **None** — all product scope, verbatim Home copy, privacy/anonymization rules, module structure, Knowledge Base UX/seed constraints, and hosting targets (`phxphoenix/about-me` -> Vercel `about-phxphoenix`) are confirmed by the stakeholder.
