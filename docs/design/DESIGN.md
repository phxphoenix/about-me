# Design System Contract v2: About phxphoenix — Personal Brand, Skills & SDLC Hub

- **Slug / Scope**: `about-me`
- **Archetype**: `swiss-editorial-light` *(custom mineral calibration: Sliced Malachite & Archival Limestone — Stitch `node_16578498341356471823`)*
- **Spatial Paradigm**: `editorial-atelier-canvas` *(paired with `swiss-archival-ledger` ruled typography on Skills, SDLC, and Knowledge Base)*
- **Motion Profile**: `editorial-grace`
- **Theme Mode**: `toggle`
- **Primary Polarity**: `light`
- **Target WCAG Level**: `WCAG 2.1 AA` (`>= 4.5:1` body/muted/status/primary-on-tint text, `>= 3.0:1` interactive borders & focus rings)
- **Version / Revision**: `2`

> **Governance**: This durable, Git-tracked contract (`docs/design/DESIGN.md`) locks the visual direction calibrated with the stakeholder in Google Stitch (`projects/3176039209414846973`, node `node_16578498341356471823`) and harmonized with the 3 Stitch `Agensi v2 Accessible` architectural plates (`agensi-plate-{overview,ecosystem,workflow}.png`). Every prototype under `.sdlc/runs/about-me/mockups/` and Wave 1 Design System Foundation (`S1` in `src/app/globals.css`) consumes these tokens, typography pairings, spatial rules, Copy Guardian constraints, and visual asset rules 1:1.

---

## Layer 1: Machine-Readable Design Tokens

### 1.1 Semantic Color Palette (OKLCH + Hex, Light Default & Dark Toggle)

All neutrals are subtly hue-tinted to warm archival limestone (Light, `94..101deg`) and cut obsidian-serpentinite (Dark, `170..176deg`) so surfaces echo sliced natural malachite and green agate without sterile gray-blue flatness or glowing terminal clichés.

```css
:root,
[data-theme="light"] {
  --ui-bg: oklch(97.3% 0.005 95);             /* #F7F6F2 — warm archival limestone canvas */
  --ui-surface: oklch(100.0% 0.000 0);        /* #FFFFFF — crisp archival sheet */
  --ui-surface-muted: oklch(94.0% 0.010 94);  /* #EDEBE4 — honed stone wash */
  --ui-border: oklch(57.8% 0.012 101);        /* #7B7A72 — interactive edge (>= 3.99:1 vs bg, 4.31:1 vs surface) */
  --ui-border-subtle: oklch(86.6% 0.014 93);  /* #D6D3C9 — hairline editorial rule & section divider */
  --ui-text: oklch(23.4% 0.013 170);          /* #18201D — deep obsidian-moss ink (16.62:1 vs surface) */
  --ui-text-muted: oklch(42.7% 0.016 166);    /* #47524D — muted slate-moss (8.13:1 vs surface) */
  --ui-primary: oklch(42.3% 0.083 166);       /* #0D5C43 — mineral malachite emerald (7.99:1 vs surface) */
  --ui-primary-hover: oklch(34.5% 0.067 166); /* #094431 — deep banded malachite hover */
  --ui-primary-fg: oklch(97.3% 0.005 95);     /* #F7F6F2 — warm ivory on emerald (7.39:1 vs primary) */
  --ui-primary-tint: oklch(94.4% 0.016 167);  /* #E3F0EA — pale celadon-malachite active wash (6.82:1) */
  --ui-success: oklch(43.4% 0.094 158);       /* #12603C — verified / copied confirmation (6.63:1 vs bg) */
  --ui-success-bg: oklch(95.0% 0.024 163);    /* #E1F4EA — pale jade confirmation badge */
  --ui-warning: oklch(47.0% 0.109 57);        /* #87480A — natural iron-ochre vein warning (6.31:1 vs bg) */
  --ui-warning-bg: oklch(96.0% 0.030 79);     /* #FDF0DC — warm ochre parchment tint */
  --ui-danger: oklch(46.0% 0.168 24);         /* #A11B24 — validation / error alert (6.63:1 vs bg) */
  --ui-danger-bg: oklch(94.8% 0.023 14);      /* #FDE8E9 — soft mineral rose error wash */
  --ui-focus-ring: oklch(42.3% 0.083 166);    /* #0D5C43 — crisp 3px focus ring (7.39:1 vs bg) */
  --ui-accent-vein: oklch(48.9% 0.104 60);    /* #8A5016 — agate ochre seam highlight (5.99:1 vs bg) */
  --ui-code-bg: oklch(20.3% 0.015 172);       /* #101916 — inlaid dark serpentinite formula slab */
  --ui-code-text: oklch(95.5% 0.009 161);     /* #EBF2EE — crisp formula ink (15.75:1 vs code-bg) */
}

[data-theme="dark"] {
  --ui-bg: oklch(17.9% 0.011 176);            /* #0C1311 — deep obsidian-mineral canvas */
  --ui-surface: oklch(21.6% 0.014 172);       /* #131C19 — honed dark serpentinite panel */
  --ui-surface-muted: oklch(26.4% 0.018 172); /* #1C2824 — layered mineral inset */
  --ui-border: oklch(52.6% 0.022 172);        /* #5E6F69 — veined jade-gray edge (3.27:1 vs surface) */
  --ui-border-subtle: oklch(32.6% 0.021 171); /* #2A3833 — hairline mineral rule */
  --ui-text: oklch(95.4% 0.008 99);           /* #F1F0EA — warm museum limestone ivory (15.23:1 vs surface) */
  --ui-text-muted: oklch(78.2% 0.018 165);    /* #AEBCB5 — frosted sage-limestone (8.83:1 vs surface) */
  --ui-primary: oklch(77.3% 0.129 165);       /* #56CFA0 — luminous jade-malachite (8.97:1 vs surface) */
  --ui-primary-hover: oklch(71.9% 0.134 163); /* #3DBE8C — vibrant malachite hover */
  --ui-primary-fg: oklch(21.3% 0.035 165);    /* #071E15 — deep pine-obsidian ink on jade (8.98:1) */
  --ui-primary-tint: oklch(28.1% 0.043 168);  /* #103025 — deep emerald active wash (7.36:1) */
  --ui-success: oklch(83.5% 0.128 164);       /* #6FE3B2 — verified / copied confirmation (9.87:1 vs bg) */
  --ui-success-bg: oklch(25.4% 0.043 164);    /* #0A291D — nocturnal jade badge */
  --ui-warning: oklch(85.2% 0.122 83);        /* #F5C76B — sunlit agate ochre (10.10:1 vs bg) */
  --ui-warning-bg: oklch(25.1% 0.040 83);     /* #2B2009 — deep ochre badge */
  --ui-danger: oklch(80.2% 0.102 14);         /* #F9A3AA — validation / error alert (8.67:1 vs bg) */
  --ui-danger-bg: oklch(23.9% 0.053 15);      /* #341317 — dark garnet alert surface */
  --ui-focus-ring: oklch(77.3% 0.129 165);    /* #56CFA0 — high-visibility focus ring (8.97:1 vs surface) */
  --ui-accent-vein: oklch(77.4% 0.111 71);    /* #E2A962 — luminous ochre vein highlight (8.35:1 vs surface) */
  --ui-code-bg: oklch(15.6% 0.011 173);       /* #080E0C — recessed obsidian formula slab */
  --ui-code-text: oklch(96.1% 0.009 161);     /* #EDF4F0 — crisp formula ink (17.43:1 vs code-bg) */
}
```

### 1.2 Expressive Typography, Font Loading & Numeric Discipline

```css
:root {
  --ui-font-display: "Newsreader", "Iowan Old Style", "Palatino Linotype", Georgia, serif;
  --ui-font-sans: "IBM Plex Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --ui-font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}
```

- **Production Font Loading (`S1`)**: Load `Newsreader` (optical size, weights 400–600 + italic), `IBM Plex Sans` (400, 500, 600, 700), and `IBM Plex Mono` (400, 500, 600) via `next/font/google` with `display: "swap"` and CSS variables bound onto `<html>`. In air-gapped local HTML mockups, keep the CSP zero-network profile and rely on crisp editorial system serif (`Iowan Old Style`, `Palatino Linotype`, `Georgia`) + sans + mono fallbacks.
- **Scale & Editorial Tension**:
  - Home Banner Headline (`h1`): `clamp(2.25rem, 4.4vw, 3.625rem)`, `line-height: 1.06`, `letter-spacing: -0.025em`, `font-weight: 500`
  - Module Page Title (`h1`): `clamp(2rem, 3.5vw, 3rem)`, `line-height: 1.08`, `letter-spacing: -0.025em`
  - Section Heading (`h2`): `clamp(1.375rem, 2.2vw, 1.875rem)`, `line-height: 1.2`, `letter-spacing: -0.018em`
  - Body Copy & Editorial Prose: `1.0625rem` (`17px`) on Home narrative (`max-width: 66ch`, `line-height: 1.72`), `1rem` (`16px`) on interactive UI and controls
  - Interactive Form Controls (`input`, `button`, `select`): `>= 1rem` (`16px`) minimum to prevent iOS Safari focus zoom
  - Eyebrows & Stage Indexes: `0.75rem`, `font-weight: 600`, `letter-spacing: +0.08em`, uppercase
- **Numeric Discipline**: Enforce `font-variant-numeric: tabular-nums` on portfolio totals (`4 Ready Packs`, `34 Playbooks`, `10 Tech Stacks`, `7 AI Roles`, `6 AI Tools`), pricing & file counts (`Free`, `$5`, `$9.99`, `7`, `18`, `68`, `42`), plate indexes (`Plate 01`–`03`), pillar indexes (`01`–`04`), SDLC stage counters (`01`–`08`), and code examples.

### 1.3 Surface Materiality, Spacing, Radius & Motion Choreography

```css
:root {
  --ui-space-1: 0.25rem;
  --ui-space-2: 0.5rem;
  --ui-space-3: 0.75rem;
  --ui-space-4: 1rem;
  --ui-space-6: 1.5rem;
  --ui-space-8: 2rem;
  --ui-space-12: 3rem;
  --ui-space-16: 4rem;
  --ui-radius-sm: 0.25rem;   /* 4px — Swiss architectural precision */
  --ui-radius-md: 0.5rem;    /* 8px — mineral slab cards & formula boxes */
  --ui-radius-lg: 0.75rem;   /* 12px — banner framing & showcase blocks */
  --ui-shadow-sm: 0 1px 2px 0 rgb(24 32 29 / 0.04);
  --ui-shadow-lg: 0 18px 40px -14px rgb(10 24 19 / 0.22);
  --ui-duration-fast: 140ms;
  --ui-duration-base: 280ms;
  --ui-ease-standard: cubic-bezier(0.22, 1, 0.36, 1);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- **Materiality**: Crisp `1px` architectural hairlines (`--ui-border-subtle` for internal dividers, `--ui-border` for interactive edges) over warm honed limestone (`#F7F6F2`). Subtle vertical rhythm, zero muddy dark box shadows, zero glassmorphism soup. The single dark inlaid slab aesthetic appears purposefully in two places: (1) the panoramic malachite/agate hero scrim on `Home` and (2) the syntax-highlighted formula blocks inside `Knowledge Base`.

### 1.4 Colorblind-Safe Accent & Syntax Palette (`--ui-viz-1..6`)

Used for SDLC stage categorization, subtle track indicators, and Knowledge Base syntax highlighting (every syntax color verified `>= 8.0:1` against `#101916` and `#080E0C`):

| Series / Syntax Token | Light Mode (OKLCH / Hex) | Dark Mode (OKLCH / Hex) | Role |
| :--- | :--- | :--- | :--- |
| `--ui-viz-1` | `oklch(42.3% 0.083 166)` / `#0D5C43` | `oklch(77.3% 0.129 165)` / `#56CFA0` | Primary malachite track / core workflow |
| `--ui-viz-2` | `oklch(48.9% 0.104 60)` / `#8A5016` | `oklch(77.4% 0.111 71)` / `#E2A962` | Ochre vein accent / tier & gate marker |
| `--ui-viz-3` | `oklch(52.0% 0.094 223)` / `#0E7490` | `oklch(75.4% 0.139 233)` / `#38BDF8` | Web & UI / secondary category |
| `--ui-viz-4` | `oklch(45.7% 0.215 277)` / `#4338CA` | `oklch(78.5% 0.104 275)` / `#A5B4FC` | Backend & Data / contracts |
| `--ui-viz-5` | `oklch(46.0% 0.168 24)` / `#A11B24` | `oklch(80.2% 0.102 14)` / `#F9A3AA` | SecOps / verification gate |
| `--ui-viz-6` | `oklch(42.7% 0.016 166)` / `#47524D` | `oklch(78.2% 0.018 165)` / `#AEBCB5` | Neutral reference & baselines |

| Syntax Token (on `#101916` / `#080E0C`) | Hex | Contrast vs `#101916` | Usage |
| :--- | :--- | :---: | :--- |
| `keyword` / `command` | `#6FE3B2` | `11.35:1` | `SELECT`, `def`, `if`, `git`, `curl`, `sha256sum` |
| `string` | `#F5C76B` | `11.31:1` | String literals & quoted patterns |
| `flag` / `number` | `#93D5FF` | `11.26:1` | `-I`, `-rn`, numeric literals |
| `operator` / `pill` | `#F9A3AA` | `9.25:1` | Inline code pills (`+`, `*`, `=`, `\|`, `&&`) |
| `identifier` | `#C8B8FF` | `10.03:1` | Column names, keys, variable names |
| `comment` | `#9EB3A9` | `8.08:1` | `#` / `--` inline annotations |

---

## Layer 2: Art Direction, Anti-Cliché Guardrails, Copy Guardian & Asset Manifest

### 2.1 Concept Thesis, Spatial Paradigm & 3-Second Rule
- **Concept Thesis**: *Sliced Malachite & Archival Limestone — Swiss Editorial Atelier.* A calm, authoritative personal monograph pairing museum-grade archival paper, ruled editorial typography, and one sweeping natural malachite & green-agate cross-section. The mineral bands reflect layered engineering craft (finance, compliance, Product Ownership, AI-assisted SDLC, and hands-on technical curiosity) without borrowing hacker-console aesthetics.
- **Spatial Architecture**:
  - Sticky single-line top navigation (`Home`, `Skills Portfolio`, `SDLC Engine`, `Knowledge Base`) + compact Light/Dark toggle — **zero left admin sidebar**.
  - **`Home`**: Full-width panoramic `malachite-agate-banner.jpg` intro band with deep emerald-obsidian gradient scrim (`rgba(8, 22, 17, 0.86)` -> `rgba(8, 22, 17, 0.56)`) carrying the editorial serif greeting and exact approved opening intro directly over the strata; followed by a ruled `At a Glance` strip (`4` highlights), asymmetric `7/5` `About Me` narrative & `Credentials / Outbound` rail, `2×2` hairline-divided `Enterprise Portfolio Pillars` ledger, concise `AI-Enhanced Product Ownership` band, and `3` destination cards (`Skills Portfolio`, `SDLC Engine`, `Knowledge Base`).
  - **`Skills Portfolio`**: Swiss editorial ledger header displaying the Agensi `v2.2.0` summary bar (`4 Ready Packs · 34 Playbooks · 10 Tech Stacks · 7 AI Roles (+ optional Skill Curator) · 6 AI Tools`), a `2×2` grid of prominent editorial product cards with exact pricing badges (`Free`, `$5`, `$9.99`, `$5`), file counts, plain-English summaries, highlights, and direct `"View on Agensi ↗"` CTAs, an interactive filterable and searchable **10 Production Tech Stacks** breakdown (category chips + live keyword search + empty/reset state), **Architectural Plates 01 & 02** with accessible full-resolution Lightbox inspection, and a ruled `7 AI Roles (+ optional Skill Curator)` roster.
  - **`SDLC Engine Showcase`**: Horizontal adaptive-track matrix (`quick`, `debug`, `feature`, `greenfield`), numbered vertical ruled timeline of all 8 core stages (`01`–`08` with `tabular-nums`), concise `T0`–`T3` routing strip noting the `Critic >= Author` floor, **Architectural Plate 03** (*How Your AI Software Team Works*) framed with the accessible full-resolution Lightbox, and a standout `"Built with this SDLC"` inlaid mineral card linking directly to `about-me` and the flagship Agensi workflow pack.
  - **`Knowledge Base`**: Focused, distraction-free reference reader following the exact stakeholder UX pattern — `4` top-level topic tabs (`Python`, `Terminal`, `SQL`, `IT Security`), underlined sub-topic tabs (`Fundamentals`, `Logic & Flow`, etc.), instant live `Search Information` input placed **directly below** the sub-topic tabs, crisp horizontal dividers between entries, bold lead-in text, dark serpentinite formula slabs with safe tokenized highlighting + inline code pills + 1-click `Copy` -> `Copied` button, optional bullet notes, and optional `Example:` block.
- **3-Second Rule**: Within 3 seconds on `Home`, visitors recognize (1) Michał (`@phxphoenix`) and his 15+ years at a Big Four audit company across the malachite strata, (2) his blend of Product Ownership + AI-assisted SDLC craft, and (3) clear paths to `Skills Portfolio`, `SDLC Engine`, and `Knowledge Base`.
- **Responsive Shell**: `min-height: 100dvh`, `env(safe-area-inset-*)`, `>= 44px` (`2.75rem`) touch targets, `>= 16px` (`1rem`) inputs, mobile hamburger drawer with `Escape` dismissal and focus restoration, zero horizontal overflow across `390x844`, `768x1024`, and `1440x900`.

### 2.2 Domain Anti-Cliché Ban List (Avoid Generic Slop — 6 Rules)
1. **No Terminal / Console / Matrix Green Clichés**: Strictly ban phosphor-neon `#00FF41`, black hacker backgrounds, fake CLI boot prompts (`$ whoami`), blinking block cursors, ASCII banners, or scanline overlays. Green is strictly precious geological malachite and deep emerald.
2. **No Isolated Stock Pebble or Floating Cutout Cards**: Never frame mineral textures as tiny rounded decorative thumbnails floating beside generic text boxes. Use the single wide panoramic slab as an intentional architectural canvas band.
3. **No Generic Admin Sidebar + 3-KPI-Card Skeleton**: Never wrap a personal monograph and reference site in a SaaS dashboard sidebar or generic equal-height KPI metric boxes with fake upward sparklines.
4. **No Uncalibrated Cool-Slate + Royal-Blue Defaults**: Never introduce sterile un-tinted gray-blue surfaces or stock corporate royal-blue/indigo button palettes.
5. **No Unstyled Native Form Controls or Stripped Focus Rings**: Every search input, tab, filter chip, toggle, and button uses semantic `--ui-*` tokens, `>= 44px` touch height, and crisp `3px` `:focus-visible` outlines.
6. **No Employer Name, Private PII, or Private Repo Exposure**: Never display the real Big Four firm name, phone numbers, personal email addresses, CV GDPR clauses, or links to private repositories anywhere in copy, alt text, metadata, or sample snippets. Always write `"a Big Four audit company"`, link Agensi packs to their live `agensi.io` URLs (`https://agensi.io/creators/phxphoenix`), and link public GitHub strictly to `https://github.com/phxphoenix` (and `https://github.com/phxphoenix/about-me`).

### 2.3 Voice & Domain Microcopy Lexicon (Copy Guardian)
- **Brand Persona**: Grounded, Analytical, Plain-Spoken.
- **Navigation Naming**: Always label `/` as **`Home`** — NEVER `"Hero Hub"`, `"Overview"`, or `"Landing"`.
- **Authentic Domain Terms**:
  - Use concrete labels: `Enterprise Portfolio Pillars`, `Skills Portfolio`, `SDLC Engine`, `Knowledge Base`, `Search Information`, `Clear search`, `Copy`, `Copied`, `Built with this SDLC`, `At a Glance`.
  - Skills descriptions state *what real-world engineering problem each plugin solves* in plain human English (e.g., *"Catches broken migrations, missing row-level security, and slow queries before release."*).
  - Knowledge Base empty search state: *"No reference notes matched your query. Try a keyword like `dict`, `grep`, `GROUP BY`, or `curl`."* -> `[Clear search]`.
  - Empty sub-topic state: *"This section is ready for future notes. Add an entry object in the topic data file to publish it here automatically."*
- **Hard Ban**: Zero `Lorem ipsum`, zero dummy placeholders, zero AI marketing clichés (*"Elevate your..."*, *"Unleash..."*, *"Seamless experience"*, *"Next-generation"*, *"Supercharge..."*).

### 2.4 Component Spec: Architectural Plate Frame & Accessible Lightbox

Harmonized architectural diagrams (`Plate 01`–`03`) appear inline inside museum-framed containers on `/skills` and `/sdlc` and open full-resolution inside an accessible modal dialog so dense callouts remain effortless to read on every viewport.

- **Plate Frame Anatomy (`<figure class="plate-frame">`)**:
  - **Container Chrome**: Light mode renders on crisp `--ui-surface` (`#FFFFFF`) framed by `1px solid var(--ui-border-subtle)` and `--ui-radius-lg` (`12px`), with subtle `--ui-shadow-sm`. Dark mode retains the deep serpentinite outer frame (`--ui-surface` / `#131C19`, border `--ui-border-subtle` / `#2A3833`) while matting the diagram image inside warm archival limestone (`#F5F3EC`) with rounded inner edge so embedded text and hairlines retain 1:1 contrast.
  - **Header / Caption Bar**: Displays monospace plate index (`Plate 01`, `Plate 02`, `Plate 03` in `--ui-accent-vein`), editorial serif title (`Newsreader`), plain-English subtitle/caption (`--ui-text-muted`), and an explicit zoom trigger button (`Inspect full resolution` / expand icon) with `min-height: 2.75rem` (`>= 44px`).
  - **Interactive Media Trigger**: The diagram preview itself is wrapped in a native `<button type="button">` (`aria-haspopup="dialog"`, descriptive `aria-label`, crisp `3px` `:focus-visible` outline) so both click and `Enter`/`Space` open the Lightbox. Intrinsic `width` and `height` attributes prevent layout shift (`CLS = 0`).
- **Accessible Lightbox Modal (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`)**:
  - **Backdrop & Chrome**: Fixed viewport overlay (`z-index: 70`, deep serpentinite scrim `rgb(6 14 11 / 0.9)`), top toolbar displaying the active plate label + title, a **Fit / Full Size** zoom toggle (`>= 44px` height), and an explicitly labeled **Close** button with minimum hit target **`>= 44x44px`**.
  - **Full-Resolution Viewing**: Scrollable inner stage (`overflow: auto`, `max-height: calc(100dvh - 7.5rem)`) supporting fit-to-screen default and 1:1 native zoom toggle (`2400px` wide) without ever triggering outer document horizontal overflow.
  - **Deterministic Dismissal & Focus Management**: Closes on (1) `Escape` key press, (2) clicking the backdrop outside the plate container, or (3) activating the Close button. Locks background page scroll (`body.lightbox-open`), traps `Tab`/`Shift+Tab` focus inside the modal toolbar while open, and restores keyboard focus deterministically to the exact plate trigger button that opened the dialog.
  - **Implementation Hygiene**: Pure React state / vanilla DOM class toggles (`hidden`, `.is-actual-size`), zero `innerHTML` / `dangerouslySetInnerHTML`, zero inline `style=` attributes, and local static assets only (`img-src 'self' data:`).

### 2.5 Visual Asset Manifest (Nano Banana 3 & Harmonized Stitch Plates — Generated & Staged)

| Asset ID | Production Path & Mockup Path | Aspect / Size | Anchor Ref | Status & Prompt Summary |
| :--- | :--- | :---: | :---: | :--- |
| `malachite-agate-banner` | `public/assets/generated/malachite-agate-banner.jpg` & `.sdlc/runs/about-me/mockups/assets/malachite-agate-banner.jpg` | `16:9` (`1344x756`, JPEG) | `ANCHOR` | **Staged (`1,009,058 B`)**. Macro top-down studio slab of natural sliced banded malachite and green agate with concentric deep emerald, jade, pine-obsidian strata and delicate warm ochre-iron mineral veins; soft gallery lighting, zero text, zero watermarks, zero glowing neon effects. |
| `agensi-plate-overview` | `public/assets/generated/agensi-plate-overview.png` & `.sdlc/runs/about-me/mockups/assets/agensi-plate-overview.png` | `10:7` (`2400x1680`, 2x PNG) | `ANCHOR` palette | **Staged (`1,622,547 B`) — Plate 01 (`/skills`)**. *Executive Overview: 4 Steps, 4 Packs & 3 Pillars*. Re-themed from Stitch `Agensi v2 Accessible` to Archival Limestone `#F5F3EC`, Deep Serpentinite `#101B17`, and Mineral Malachite `#0D5C43` (100% local static PNG, Lightbox enabled). |
| `agensi-plate-ecosystem` | `public/assets/generated/agensi-plate-ecosystem.png` & `.sdlc/runs/about-me/mockups/assets/agensi-plate-ecosystem.png` | `5:4` (`2400x1920`, 2x PNG) | `ANCHOR` palette | **Staged (`1,526,602 B`) — Plate 02 (`/skills`)**. *Ecosystem Map: Your Idea → 4 Skill Packs → Ship-Ready App*. Shows 4 smart modes, 6 AI tools, 7-role team workflow, 10 auto-detecting stacks, and ship-ready outputs in Limestone + Serpentinite + Malachite (Lightbox enabled). |
| `agensi-plate-workflow` | `public/assets/generated/agensi-plate-workflow.png` & `.sdlc/runs/about-me/mockups/assets/agensi-plate-workflow.png` | `120:154` (`2400x3080`, 2x PNG) | `ANCHOR` palette | **Staged (`2,553,759 B`) — Plate 03 (`/sdlc`)**. *How Your AI Software Team Works: End-to-End Workflow*. Covers Phase 1 (Clarify, Pick Tools, Design), Approval Gate, Phase 2 (Build, Double-Check, Ship Safely), AI cost presets, safety guards, and 10-stack pack summary (Lightbox enabled). |

*(All other surfaces — `Knowledge Base`, product cards, and stack filters — are intentionally **Code/SVG-only** using crisp `1.75px` inline icons and hairline editorial geometry so reading and filtering remain fast and focused.)*

### 2.6 CSS & Tailwind v4 `@theme` Implementation Mapping (Wave 1 `S1`)

In `src/app/globals.css`, declare `:root` / `[data-theme="light"]` and `[data-theme="dark"]` using the exact OKLCH tokens above, then bridge them cleanly via Tailwind CSS v4 `@theme inline`:

```css
@theme inline {
  --color-bg: var(--ui-bg);
  --color-surface: var(--ui-surface);
  --color-surface-muted: var(--ui-surface-muted);
  --color-border: var(--ui-border);
  --color-border-subtle: var(--ui-border-subtle);
  --color-ink: var(--ui-text);
  --color-ink-muted: var(--ui-text-muted);
  --color-primary: var(--ui-primary);
  --color-primary-hover: var(--ui-primary-hover);
  --color-primary-fg: var(--ui-primary-fg);
  --color-primary-tint: var(--ui-primary-tint);
  --color-accent-vein: var(--ui-accent-vein);
  --color-code-bg: var(--ui-code-bg);
  --color-code-text: var(--ui-code-text);
  --color-success: var(--ui-success);
  --color-success-bg: var(--ui-success-bg);
  --color-warning: var(--ui-warning);
  --color-warning-bg: var(--ui-warning-bg);
  --color-danger: var(--ui-danger);
  --color-danger-bg: var(--ui-danger-bg);
  --color-focus-ring: var(--ui-focus-ring);
  --font-display: var(--ui-font-display);
  --font-sans: var(--ui-font-sans);
  --font-mono: var(--ui-font-mono);
}
```
