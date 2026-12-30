# Specification: SQL Knowledge Base Dialects & Copyable Rich Code Blocks

- **Slug**: `sql-knowledge-dialects`
- **Track**: `feature`
- **Context**: `brownfield`
- **Status**: `Draft`
- **Date**: `2026-12-30`
- **UI Surface Assessment**: `Visual UI In Scope: true`

---

## 1. Problem Statement & Goal

The Knowledge Base (`/knowledge`) currently models every topic as a flat 2-level hierarchy (`Topic -> Sub-Topic`) with a single primary code snippet plus an optional non-copyable `Example:` block (`showCopy={false}`), and seeds `SQL` with only two generic sample entries (`Query Patterns`, `Window Functions`).

The stakeholder (`@phxphoenix`) wants to turn the **SQL** section of `/knowledge` into a practical, dialect-organized SQL reference engine while preserving the empty-ready ergonomics and backward compatibility of `Python`, `Terminal`, and `IT Security`:
1. Split **SQL** into three dialect subsections: **SQLite**, **Postgres SQL**, and **MySQL**.
2. Populate **SQLite** with a comprehensive, curated two-track reference — **Fundamentals** (~39–45 entries) and **Beyond the Basics** (~23 entries) — organized under nested level-3 track tabs.
3. Keep **Postgres SQL** and **MySQL** empty-ready so they display the clean `"Ready for future notes"` state today and accept either nested tracks (e.g., `Fundamentals` / `Beyond the Basics`) or direct entries later purely via data files with zero React component changes.
4. Upgrade entry rendering so notes can compose multiple structured content blocks (prose paragraphs with inline code pills, bold subheadings, bullet lists, responsive data/comparison tables, and **multiple separate syntax-highlighted code blocks**), and ensure **every code block** (primary, secondary, and legacy `example`) has its own top-right **Copy** button with `Copied` feedback.

**Measurable Goal**: Deliver a statically pre-rendered, WCAG 2.1 AA compliant, Light/Dark themed Knowledge Base upgrade on `/knowledge` with 3 SQL dialects (`SQLite`, `Postgres SQL`, `MySQL`), 62–68 curated SQLite reference entries across `Fundamentals` and `Beyond the Basics`, rich multi-block rendering with 1-click Copy on every code block, full-content live `Search Information` filtering, and zero regressions across `Python`, `Terminal`, `IT Security`, privacy guards, or security headers.

---

## 2. Scope Boundaries

### In Scope
- **3-Level Optional Knowledge Base Hierarchy (`Topic -> Sub-Topic -> Optional Nested Track`)**:
  - Extend the Knowledge Base data contract (`src/contracts/knowledge.ts`) so a `KnowledgeSubTopic` may optionally define nested child tracks (`tracks?: KnowledgeTrack[]`), and a `KnowledgeEntry` may optionally reference a `trackId` when belonging to a sub-topic with tracks.
  - Under **SQL** (`id: "sql"`), replace the two legacy sub-topics with three dialect sub-topics:
    1. **SQLite** (`id: "sqlite"`) with two nested tracks:
       - **Fundamentals** (`id: "fundamentals"`) — ~39–45 curated SQLite fundamentals entries.
       - **Beyond the Basics** (`id: "beyond-the-basics"`) — ~23 curated SQLite beyond-the-basics entries.
    2. **Postgres SQL** (`id: "postgres-sql"`) — empty-ready (zero entries; supports adding `tracks` or direct entries later via data files only).
    3. **MySQL** (`id: "mysql"`) — empty-ready (zero entries; supports adding `tracks` or direct entries later via data files only).
  - Keep **Python**, **Terminal**, and **IT Security** on their existing 2-level (`Topic -> Sub-Topic`) structure without requiring `tracks` or `trackId`.
- **Rich Multi-Block Entry Anatomy & Universal Copyable Code Blocks**:
  - Extend `KnowledgeEntrySchema` with backward-compatible optional structured `blocks` supporting:
    - `paragraph`: prose paragraph with safe inline code pills (`` `ROWS` ``) and bold emphasis (`**text**`), rendered strictly as React nodes.
    - `subheading`: bold section subheading within an entry (e.g., `Boundary options`, `Input table`, `Output`).
    - `list`: unordered bullet list supporting inline code pills and bold emphasis.
    - `table`: compact comparison/example data table (`caption?`, `headers`, `rows`) wrapped in an accessible horizontally scrollable container (`overflow-x-auto`) with inline code pill support.
    - `code`: standalone syntax-highlighted code block (`language`, `rawSnippet`, optional `lines`, optional `label`).
  - Ensure **every** code block rendered inside any entry — primary code block, every `code` block inside `blocks[]`, and legacy `entry.example` (`showCopy={true}`) — renders in its own `<CodeBlock>` with safe `CodeToken[]` syntax highlighting (zero `dangerouslySetInnerHTML`) and a top-right `>= 44x44px` **Copy** button (`Copy` -> `Copied` + `aria-live="polite"`).
  - Expand `SQL_KEYWORDS` and SQL operator tokenization in `src/lib/code-tokenizer.ts` (keeping linear-time regexes and zero HTML mutation) so SQLite window functions, CTEs, date/string/conditional functions, and arithmetic operators highlight accurately via `tokenizeCode()`.
- **Complete Curated SQLite Curriculum**:
  - Author modular, Zod-validated SQLite data files (e.g., `src/data/knowledge/sql/sqlite-fundamentals.ts`, `src/data/knowledge/sql/sqlite-beyond.ts`, composed by `src/data/knowledge/sql.ts`) covering 100% of the stakeholder's SQLite topics (enumerated in Section 4.2).
- **Updated Live Search & Authoring Docs**:
  - Extend `filterKnowledgeEntries()` to search across all rich `blocks[]` content (`paragraph`, `subheading`, `list`, `table`, `code`) in addition to `leadIn`, `rawSnippet`, `lines`, `notes`, `example`, and `tags`.
  - Update `/knowledge` masthead subtitle copy (in `src/app/knowledge/page.tsx`) and `src/data/knowledge/README.md` to document dialect sub-topics, optional nested tracks, and multi-block authoring.

### Out of Scope (Non-Goals)
- Authoring Postgres SQL or MySQL reference entries in this iteration (both remain intentionally empty-ready).
- Expanding `Python`, `Terminal`, or `IT Security` beyond their existing 2 sample entries each.
- Interactive in-browser SQL execution (WebAssembly SQLite playground), backend persistence, user accounts, bookmarks, or URL query-string deep-linking beyond existing client state.
- Changes to `/`, `/skills`, `/sdlc`, global header/footer navigation, or `docs/design/DESIGN.md` color/typography tokens.

---

### Brownfield Reconnaissance

#### Module Dependency Map
- **Route Entry**: `src/app/knowledge/page.tsx` (Server Component) imports `knowledgeTopics` from `src/data/knowledge/index.ts` and passes it to client island `KnowledgeExplorer`.
- **Contracts**:
  - `src/contracts/code-token.ts` (`CodeTokenKindSchema`, `CodeTokenSchema`, `CodeLineSchema`)
  - `src/contracts/knowledge.ts` (`KnowledgeTopicIdSchema`, `KnowledgeLanguageSchema`, `KnowledgeSubTopicSchema`, `KnowledgeEntrySchema`, `KnowledgeTopicSchema`) — re-exported by `src/contracts/index.ts`.
- **Tokenizer & UI Primitives**:
  - `src/lib/code-tokenizer.ts` (`tokenizeCode`, `joinCodeLines`) — consumed by `CodeBlock` and data modules.
  - `src/components/ui/code-block.tsx` (`CodeBlock`) -> `src/components/ui/copy-button.tsx` (`CopyButton`).
  - `src/components/ui/tabs.tsx` (`Tabs`, supports `variant: "pill" | "underline"` and full ARIA keyboard navigation: `ArrowLeft`, `ArrowRight`, `Home`, `End`).
  - `src/components/ui/empty-state.tsx`, `src/components/ui/input.tsx` (`SearchInput`), `src/components/ui/divider.tsx`, `src/components/ui/button.tsx`.
- **Knowledge Base Feature**:
  - `src/features/knowledge/components/knowledge-explorer.tsx` (`KnowledgeExplorer`) — manages `activeTopicId`, `activeSubTopicId`, `query`, and renders `Tabs`, `SearchInput`, `EmptyState`, and `KnowledgeEntryCard`.
  - `src/features/knowledge/components/knowledge-entry-card.tsx` (`KnowledgeEntryCard`) — renders entry `leadIn`, primary `CodeBlock`, `notes` (with `renderInlineCodeText`), and legacy `example` (currently passes `showCopy={false}` — must change to `showCopy={true}`).
  - `src/features/knowledge/lib/filter-entries.ts` (`filterKnowledgeEntries`) — pure case-insensitive filter helper.
- **Data Modules**:
  - `src/data/knowledge/index.ts` -> aggregates `python.ts`, `terminal.ts`, `sql.ts`, `it-security.ts` and validates with `KnowledgeCollectionSchema.parse(...)`.
  - `src/data/knowledge/README.md` — authoring guide.

#### Blast Radius
- **Modified Contracts**: `src/contracts/knowledge.ts` (additive, backward-compatible schema changes for optional `tracks`, optional `trackId`, optional `blocks`, and optional primary `lines`/`rawSnippet` when `blocks` provides code blocks — or keeping `lines`/`rawSnippet` optional when `blocks` is present while preserving legacy shape).
- **Modified Tokenizer**: `src/lib/code-tokenizer.ts` (expanded `SQL_KEYWORDS` + SQL operators `<>`, `%`, `-` without altering `python`/`bash`/`http`/`text` behavior).
- **Modified Feature UI & Logic**:
  - `src/features/knowledge/components/knowledge-explorer.tsx` (Level 3 track switcher when active sub-topic defines `tracks`, scoped search counter & panel ARIA wiring).
  - `src/features/knowledge/components/knowledge-entry-card.tsx` (rich block renderer for `paragraph`, `subheading`, `list`, `table`, `code`; `showCopy={true}` on legacy `example` blocks).
  - `src/features/knowledge/lib/filter-entries.ts` (search indexing across `blocks[]`).
  - `src/app/knowledge/page.tsx` (updated masthead description).
- **Modified / Added Data Files**:
  - `src/data/knowledge/sql.ts` + modular SQLite data files under `src/data/knowledge/sql/` (e.g., `sqlite-fundamentals.ts`, `sqlite-beyond.ts`).
  - `src/data/knowledge/README.md`.
- **Affected Tests**:
  - `src/features/knowledge/__tests__/knowledge.test.tsx`: currently asserts `parsed.entries.length <= 2` and `totalEntries === 8` across all 4 topics and clicks SQL's legacy `"Window Functions"` sub-tab. Must be updated to keep the 2-entry check for `Python`/`Terminal`/`IT Security` and verify the new SQL dialect/track structure, multi-block rendering, and copy buttons.
  - `src/contracts/__tests__/contracts.test.ts`: add schema tests for nested `tracks`/`trackId`, invalid `trackId` rejection, and rich `blocks[]` validation while keeping all legacy contract tests passing.
  - `src/lib/__tests__/site-config-and-tokenizer.test.ts`: add tests for expanded SQL keywords/operators and linear-time guarantees.
  - `e2e/about-me.spec.ts`: verify SQL dialect tabs, SQLite `Fundamentals` / `Beyond the Basics` switching, empty-ready `Postgres SQL` & `MySQL`, multi-block tables/code copy, and zero horizontal overflow across `390x844`, `768x1024`, `1440x900` in Light & Dark modes.

#### Existing Contracts & Invariants (Must Not Break)
1. **Strict Email-Address Privacy Guard (`src/__tests__/privacy-and-security-guard.test.ts`)**:
   - The existing automated test scans all production source files (`src/data/**` included) and built `.next/server/app/**/*.html` against `/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i`.
   - **Critical Constraint**: In the SQLite Beyond the Basics `INSTR` + `SUBSTR` email-splitting entry (and all other SQL examples), NEVER include literal `name@domain.tld` strings (e.g., `alice@example.com`). Demonstrate the query using column references (e.g., `email`) and, if showing sample values, use domainless/internal handles such as `'alex@corp'` or `'ops@internal'` (no `.tld`) so the strict PII guard passes without weakening any security regex.
2. **Zero `dangerouslySetInnerHTML` & CSP Hygiene**:
   - `privacy-and-security-guard.test.ts` bans `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `eval(`, and `new Function` across all production source files. All inline code pills, bold emphasis, tables, and code blocks MUST render via safe React JSX nodes.
3. **Design Token Discipline (`docs/design/DESIGN.md`)**:
   - `privacy-and-security-guard.test.ts` bans raw Tailwind palette classes (`bg-slate-*`, `text-blue-*`, etc.) outside `src/app/globals.css`. Use semantic `--ui-*` tokens bridged via `@theme inline` (`bg-surface`, `bg-surface-muted`, `border-border-subtle`, `text-ink`, `text-ink-muted`, `text-primary`, `bg-code-bg`, etc.).
4. **Static Pre-Rendering Without `output: "export"`**:
   - `npm.cmd run build` must statically pre-render `/`, `/skills`, `/sdlc`, `/knowledge` with intact `next.config.ts` security headers.
5. **Backward Compatibility for `Python`, `Terminal`, `IT Security`**:
   - Existing `python.ts`, `terminal.ts`, and `it-security.ts` data files must remain valid under `KnowledgeTopicSchema` without requiring migration.

#### Characterization Test Plan
Before refactoring `KnowledgeExplorer`, `KnowledgeEntryCard`, `filterKnowledgeEntries`, or `KnowledgeTopicSchema`, preserve and run the existing characterization suite (`npm.cmd run test`) covering:
- Legacy 2-level topic/sub-topic switching (`Python`, `Terminal`, `IT Security`).
- Legacy `KnowledgeEntry` shape (`leadIn`, `lines`, `rawSnippet`, `notes`, `example`, `tags`).
- `CodeBlock` XSS escaping (`<img ... onerror=...>` rendered as literal text), `CopyButton` success/error states, and `tokenizeCode` linear-time adversarial input check.
- `privacy-and-security-guard.test.ts` full-tree scan.

---

### UI Surface Assessment
- **Visual UI In Scope**: `true`
- **Candidate UI Modules**:
  - `knowledge-explorer` (`Knowledge Base — SQL Dialects, Nested Tracks & Rich Multi-Block Entries`)

---

## 3. Actors, Permissions & Security Boundaries

- **Public Visitor**: Read-only anonymous access to `/knowledge`. Can switch topics, dialects, and nested tracks, filter live via `Search Information`, inspect tables/code blocks, and copy any code block to the clipboard.
- **Content Maintainer (`@phxphoenix`)**: Adds or edits dialect tracks, sub-topics, or rich entries strictly inside `src/data/knowledge/**` without touching UI components.
- **Security Boundaries**:
  - Zero `dangerouslySetInnerHTML` / `innerHTML` / raw HTML parsing for prose, inline pills, tables, or syntax highlighting.
  - Zero PII literals (including fake `user@domain.tld` email addresses), employer names, or private repo references in any SQL example or table.
  - All tokenization runs in linear time (`O(n)`) with no catastrophic regex backtracking.
  - Static build preserves strict CSP (`default-src 'self'`, `frame-ancestors 'none'`) and clipboard functionality.

---

## 4. User Journeys & Functional Requirements

### 4.1 Navigation & Hierarchy Flows

1. **SQL Dialect & Track Selection Flow**:
   - Visitor selects **SQL** in the Level 1 topic tabs (`Python`, `Terminal`, `SQL`, `IT Security`).
   - Level 2 sub-topic tabs render the 3 SQL dialects: **SQLite** (selected by default), **Postgres SQL**, and **MySQL**.
   - When **SQLite** is active, a Level 3 track switcher renders directly beneath the dialect tabs with two options: **Fundamentals** (selected by default) and **Beyond the Basics**, styled cleanly within the `docs/design/DESIGN.md` token system (e.g., compact pill/segmented switcher matching the reference screenshot while maintaining `>= 44px` touch targets and ARIA `role="tablist"` keyboard navigation).
   - `Search Information` sits directly below the active tab bar (below Level 3 track tabs when the active sub-topic has tracks, or below Level 2 sub-topic tabs when it does not).
   - Switching between **Fundamentals** and **Beyond the Basics** updates the visible entries and status counter immediately.
2. **Empty-Ready Dialect Flow (`Postgres SQL` / `MySQL`)**:
   - Visitor selects **Postgres SQL** or **MySQL** under **SQL**.
   - Because neither dialect has tracks or entries yet, no Level 3 track bar is rendered, and the panel displays the clean `EmptyState` (`"Ready for future notes"`).
   - If a maintainer later adds `tracks` (e.g., `Fundamentals`, `Beyond the Basics`) or direct `entries` to `Postgres SQL` or `MySQL` in `src/data/knowledge/sql.ts`, the UI automatically renders them with zero component edits.
3. **Rich Entry Reading & Multi-Block Copy Flow**:
   - Each entry is separated by a crisp horizontal divider and opens with a bold lead-in heading (`h2`, supporting inline code pills such as `` `ROW_NUMBER()` ``).
   - Rich entries render ordered content blocks: prose paragraphs (with inline code pills and bold emphasis), bold subheadings, bulleted lists, responsive comparison/output tables, and one or more distinct syntax-highlighted `<CodeBlock>` slabs.
   - Every `<CodeBlock>` displays a top-right **Copy** button (`>= 44x44px` touch target). Clicking **Copy** copies that specific block's `rawSnippet` to the clipboard and transitions only that button to `Copied` for 2 seconds with an `aria-live="polite"` announcement.
4. **Live Search Flow (`Search Information`)**:
   - Typing into `Search Information` filters entries in the currently active view (active topic + active sub-topic + active track when present) in real time across lead-ins, prose paragraphs, subheadings, bullet lists, table headers/cells, every code block's text, legacy notes/examples, and tags.
   - Clearing the input restores all entries in the active view; non-matching queries render `"No reference notes matched your search"` with a 1-click **Clear search** button that clears the input and restores focus.
5. **Non-SQL Backward Compatibility Flow**:
   - Selecting `Python`, `Terminal`, or `IT Security` renders their existing 2-level sub-topic tabs and seed entries without a Level 3 track bar, and both their primary code block and `Example:` code block now offer 1-click Copy buttons.

### 4.2 Curated SQLite Curriculum Coverage

#### Track 1: `SQLite -> Fundamentals` (~39–45 curated entries)
Must cover the complete stakeholder topic set with accurate SQLite syntax, clear plain-English explanations, inline code pills, comparison tables where applicable, and copyable SQL blocks:
1. **Window Functions & Frames**:
   - Window frames (`ROWS` vs `RANGE`, boundary options: `CURRENT ROW`, `n PRECEDING`, `n FOLLOWING`, `UNBOUNDED PRECEDING`, `UNBOUNDED FOLLOWING`, and SQLite `julianday(date)` note for date-range frames)
   - Window functions with aggregation (`SUM()` / `AVG()` / `COUNT()` with `OVER (ORDER BY ...)` and `PARTITION BY`)
   - `NTILE(n)` bucket distribution
   - Ranking functions (`ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`) with input & output comparison tables
   - `LAG()` and `LEAD()` (with optional offset and default value)
   - `ROW_NUMBER()` with `PARTITION BY` + `ORDER BY`, filtering top-1 per group in an outer query, multi-column `PARTITION BY`, `ORDER BY` `ASC`/`DESC`, and mandatory `OVER ()` clause
2. **CTEs, Set Combinations & Joins**:
   - Common Table Expressions (`WITH ... AS`)
   - `UNION` vs `UNION ALL` (deduplication & performance) + `UNION ALL` inside a subquery with `GROUP BY`
   - Self-joins (e.g., employees and managers table alias pattern)
   - Joining tables with nested queries (`AS` derived table alias)
   - Combining multiple tables (legacy comma syntax with `WHERE` vs explicit `JOIN ... ON`)
3. **Subqueries, Grouping & Aggregates**:
   - Subqueries overview (Scalar, Row, Table) and subqueries in `WHERE` with `AVG()`
   - `WHERE` vs `HAVING` execution order, `GROUP BY`, `ROUND(AVG(...), 2)`, and combining row values with aggregate values via nested query
   - Aggregate functions (`MAX`, `MIN`, `AVG`, `COUNT`, `COUNT(*)`, `SUM` — including `NULL` handling)
4. **Date & Time Functions (SQLite)**:
   - `DATE()` and `STRFTIME()` with format specifiers (`%Y`, `%m`, `%d`, `%H`, `%M`, `%S`) and case-sensitivity note
   - Filtering dates in `WHERE`, `JULIANDAY()` date difference calculations, ISO `YYYY-MM-DD` comparisons, and `BETWEEN` / `NOT BETWEEN`
5. **Numeric & Arithmetic Operations**:
   - `ROUND()`, modulo (`%`), complex arithmetic & parentheses precedence
   - Arithmetic operator reference table (`+`, `-`, `*`, `/`)
   - Integer vs float division in SQLite (`7 / 2` -> `3` vs `7 / 2.0` -> `3.5`)
6. **Filtering, Sorting, Matching & Core SQL Foundations**:
   - Aliases (`AS` for columns and tables)
   - `LIKE` wildcards (`%`, `_`, and SQLite ASCII case-insensitivity note)
   - `BETWEEN`, `IN`, `LIMIT`
   - Multi-column `ORDER BY` and `ORDER BY ASC` / `DESC`
   - `IS NULL` / `IS NOT NULL`
   - Booleans & three-valued logic (`TRUE`/`FALSE`, `NULL > 5` evaluating to `NULL`, `IS TRUE` / `IS NOT FALSE`)
   - Parentheses precedence with `AND` / `OR`, plus `AND` / `OR` / `NOT`
   - `WHERE` comparison operators (`=`, `!=`/`<>`, `<`, `<=`, `>`, `>=`)
   - `DISTINCT`, `SELECT *`, `SELECT ... FROM`, and SQL introduction

#### Track 2: `SQLite -> Beyond the Basics` (~23 curated entries)
Must cover the complete stakeholder topic set:
1. **Analytical & Window Patterns**:
   - Latest / best row per key (`ROW_NUMBER()` + CTE `WHERE rn = 1`)
   - Running cumulative totals (`SUM() OVER (ORDER BY ...)` and partitioned running totals with `PARTITION BY`)
   - Percentage share of total (`revenue * 100.0 / SUM(revenue) OVER ()`)
   - Top N per group (`ROW_NUMBER()` vs `RANK()` tie-handling)
2. **Recursive CTEs & Set Operations**:
   - Recursive CTEs: parent/child hierarchy walk + numeric counter/sequence generator (`WITH RECURSIVE`)
   - Set operations: `EXCEPT`, `INTERSECT`, and `UNION` vs `UNION ALL` comparison
3. **Conditional Aggregation & Pivoting**:
   - Conditional aggregation pivot (`GROUP BY` + `SUM(CASE WHEN ... THEN ... ELSE 0 END)`)
   - `SUM(CASE ...)` weighted sums & conditional counts
   - `COUNT(CASE ...)` without `ELSE` (relying on `COUNT` ignoring `NULL`)
4. **String Manipulation (SQLite)**:
   - String concatenation with `||` and `COALESCE()` for `NULL` safety
   - `REPLACE()`
   - `TRIM()`, `LTRIM()`, `RTRIM()` and nesting
   - `INSTR()` + `SUBSTR()` for splitting delimited values / email parts (using `email` column and non-`.tld` sample strings to preserve the strict email PII guard)
   - `SUBSTR()` 1-indexed positions and negative start offsets
   - `LENGTH()`, `UPPER()`, `LOWER()`
5. **Conditional & Null Helpers**:
   - `NULLIF()` (safe division-by-zero guard)
   - `IIF(condition, true_val, false_val)`
   - `COALESCE()` fallback chains
   - `CASE` in `ORDER BY` (custom sort priority)
   - `CASE` in `SELECT` (bucketing / labeling)

### 4.3 Data Model Requirements (`src/contracts/knowledge.ts`)
- `KnowledgeTrackSchema`: `{ id: kebab-case, label: string, description?: string }`
- `KnowledgeSubTopicSchema`: `{ id, label, description?, tracks?: KnowledgeTrackSchema[] }`
- `KnowledgeContentBlockSchema` (discriminated union on `type`):
  - `{ type: "paragraph", text: string }`
  - `{ type: "subheading", text: string }`
  - `{ type: "list", items: string[] }`
  - `{ type: "table", caption?: string, headers: string[], rows: string[][] }` (validated so every row length matches `headers.length`)
  - `{ type: "code", language?: KnowledgeLanguage, label?: string, rawSnippet: string, lines?: CodeLine[] }`
- `KnowledgeEntrySchema`:
  - Preserves all legacy fields (`id`, `subTopicId`, `leadIn`, `language`, `notes?`, `example?`, `tags`) so `python.ts`, `terminal.ts`, and `it-security.ts` require zero edits.
  - Adds optional `trackId?: string` (kebab-case) and optional `blocks?: KnowledgeContentBlock[]`.
  - Allows `lines` and `rawSnippet` to be optional **only** when `blocks` is provided and non-empty (enforced via `.superRefine`); legacy entries without `blocks` continue to require `lines` and `rawSnippet`.
- `KnowledgeTopicSchema.superRefine`:
  - Validates that every `entry.subTopicId` exists in `topic.subTopics`.
  - Validates that if the referenced sub-topic defines non-empty `tracks`, every entry under that sub-topic MUST specify a valid `trackId` matching one of those `tracks[].id`.
  - Validates that if the referenced sub-topic does NOT define `tracks`, `entry.trackId` must be undefined (prevents orphaned track references).
  - Validates unique `entry.id` within the topic and unique `track.id` within each sub-topic.

---

## 5. Acceptance Criteria (Traceability Source)

- **AC-1 (SQL 3-Dialect Split & SQLite Nested Tracks)**:
  Given a visitor navigates to `/knowledge` and selects the `SQL` topic tab,
  When the SQL view renders,
  Then Level 2 dialect tabs display exactly `SQLite`, `Postgres SQL`, and `MySQL` in that order, `SQLite` is selected by default, and a Level 3 track tablist renders `Fundamentals` (selected by default) and `Beyond the Basics`, with full keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`).

- **AC-2 (Curated SQLite Fundamentals & Beyond the Basics Coverage)**:
  Given the validated `sqlTopic` data module,
  When inspected in unit tests and rendered on `/knowledge`,
  Then `SQLite -> Fundamentals` contains 39 to 45 curated entries covering window frames (`ROWS`/`RANGE`), window aggregation, `NTILE`, ranking functions with input/output tables, `LAG`/`LEAD`, `ROW_NUMBER`, CTEs, `UNION`/`UNION ALL`, self-joins, joins, subqueries, `WHERE`/`HAVING`/`GROUP BY`, aggregates, SQLite date functions (`DATE`, `STRFTIME`, `JULIANDAY`), numeric/arithmetic & integer vs float division, `LIKE`/`BETWEEN`/`IN`/`LIMIT`/`ORDER BY`, `IS NULL`/booleans, and `SELECT` basics; and `SQLite -> Beyond the Basics` contains 20 to 25 curated entries covering latest row per key, running totals, percentage share, top N per group, recursive CTEs, set operations (`EXCEPT`/`INTERSECT`), conditional aggregation pivots, `SUM(CASE)`/`COUNT(CASE)`, string functions (`||`, `REPLACE`, `TRIM`/`LTRIM`/`RTRIM`, `INSTR`+`SUBSTR`, `SUBSTR`, `LENGTH`/`UPPER`/`LOWER`), and `NULLIF`/`IIF`/`COALESCE`/`CASE`.

- **AC-3 (Empty-Ready Postgres SQL & MySQL Dialects + Zero-UI-Edit Extensibility)**:
  Given a visitor selects `SQL -> Postgres SQL` or `SQL -> MySQL`,
  When the panel renders,
  Then no Level 3 track switcher is shown and the panel displays the clean `EmptyState` (`"Ready for future notes"`); and when a unit test supplies a valid `Postgres SQL` or `MySQL` sub-topic extended purely via data with either direct entries OR nested `tracks` + entries, `KnowledgeExplorer` automatically renders the tracks/entries and makes them searchable with zero React component edits.

- **AC-4 (Rich Multi-Block Entry Rendering & Safe Tokenization)**:
  Given a rich SQLite entry containing `blocks` (paragraphs with inline code pills/bold text, subheadings, bullet lists, comparison tables, and multiple `code` blocks),
  When rendered in `KnowledgeEntryCard`,
  Then every block renders in declared order using semantic `--ui-*` design tokens, tables wrap in an accessible horizontal-scroll container without breaking page width, inline backtick tokens render as monospace code pills, and zero `dangerouslySetInnerHTML`, `innerHTML`, or raw HTML injection occurs (verified by XSS payload escaping test and static guard).

- **AC-5 (Universal Copy Button on Every Code Block)**:
  Given any Knowledge Base entry rendered on `/knowledge` (including multi-code-block SQLite entries AND legacy `Python`/`Terminal`/`IT Security` entries with `Example:` blocks),
  When inspected and interacted with,
  Then **every** rendered `<CodeBlock>` displays its own top-right `Copy` button (`>= 44x44px` touch target), clicking a block's `Copy` button writes that exact block's `rawSnippet` to `navigator.clipboard.writeText`, transitions that button to `Copied` with an `aria-live="polite"` announcement, and shows explicit `Copy failed` feedback if clipboard access is rejected.

- **AC-6 (Full-Content Live `Search Information` Filtering)**:
  Given a visitor is viewing any topic/dialect/track (including `SQL -> SQLite -> Fundamentals` or `Beyond the Basics`),
  When they type a query into `Search Information` matching text inside a `paragraph`, `subheading`, `list` item, `table` cell, secondary `code` block, `leadIn`, or `tags`,
  Then only matching entries in the active view remain visible immediately, the `aria-live="polite"` status counter updates accurately, non-matching queries show `"No reference notes matched your search"` with a 1-click `Clear search` button, and clicking `Clear search` restores all entries in the active view and focuses the search input.

- **AC-7 (Schema Validation & Backward Compatibility for Existing Topics)**:
  Given `KnowledgeTopicSchema` and the existing `Python`, `Terminal`, and `IT Security` data files,
  When validated by unit tests,
  Then `Python`, `Terminal`, and `IT Security` continue to pass schema validation and render their existing 2-level sub-topics and 2 seed entries each without modification; and `KnowledgeTopicSchema` rejects entries with unknown `subTopicId`, missing/unknown `trackId` on a tracked sub-topic, stray `trackId` on an untracked sub-topic, mismatched table row column counts, or duplicate entry IDs.

- **AC-8 (Privacy Guard, Design Token Discipline, Accessibility & Static Build)**:
  Given the full codebase and production build (`npm.cmd run build`),
  When tested via `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd run test`, and `npm.cmd run test:e2e`,
  Then all 4 routes statically pre-render with strict security headers, `privacy-and-security-guard.test.ts` passes with zero PII/email/employer/private-repo/raw-palette/unsafe-sink violations, and `/knowledge` (including SQLite tables and multi-block entries) passes `390x844`, `768x1024`, and `1440x900` Light & Dark zero-horizontal-overflow and `@axe-core` WCAG 2.1 AA audits with zero serious/critical violations.

---

## 6. Data, Migration & Non-Functional Requirements

- **Data Architecture**:
  - Split SQLite data cleanly into modular TypeScript files under `src/data/knowledge/sql/` (e.g., `sqlite-fundamentals.ts`, `sqlite-beyond.ts`) aggregated by `src/data/knowledge/sql.ts`, using `tokenizeCode(..., "sql")` where appropriate to keep authoring concise and maintainable.
  - No database migrations; 100% static local TypeScript modules validated by Zod at module load and build time.
- **Performance & Bundle Discipline**:
  - Because `SQLite` adds ~65 structured entries, keep `tokenizeCode` fast and linear-time; avoid duplicating pre-expanded `CodeToken[]` JSON blobs for every line when `CodeBlock` or module-level `tokenizeCode()` can tokenize cleanly without bloating source readability.
  - Keep client state minimal and memoized (`useMemo`) so typing in `Search Information` across 45 entries stays instant (`< 16ms` filter pass).
- **Accessibility & Responsive Craft**:
  - Every tab button (Level 1, Level 2, Level 3), `Copy` button, and `Clear search` button MUST maintain `>= 44x44px` touch targets and `3px` `:focus-visible` outlines.
  - Search input font size `>= 16px` (`1rem`) to prevent iOS Safari zoom.
  - Data tables inside entries use semantic `<table>`, `<thead>`, `<th scope="col">`, `<tbody>`, `<td>` wrapped in `overflow-x-auto` so wide tables scroll internally on `390x844` mobile with zero page-level horizontal overflow.
  - Light and Dark mode contrast parity (`>= 4.5:1` text, `>= 3:1` borders/controls) using exclusively `docs/design/DESIGN.md` semantic tokens.
- **Security & Privacy**:
  - Zero `dangerouslySetInnerHTML`, zero external CDN assets, zero email-shaped literals (`a@b.cd`) in sample SQL strings, intact CSP and HTTP security headers.

---

## 7. Open Questions

- **None** — all dialect names (`SQLite`, `Postgres SQL`, `MySQL`), SQLite nested tracks (`Fundamentals`, `Beyond the Basics`), full SQLite topic list, empty-ready Postgres/MySQL behavior, universal per-code-block Copy button requirement, and brownfield privacy/accessibility invariants are unambiguously defined.
