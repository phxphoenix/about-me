# ADR-0003: Hierarchical Knowledge Tracks and Discriminated Rich Content Blocks

- **Status**: Accepted
- **Date**: 2026-12-30
- **Related Spec**: `docs/specs/sql-knowledge-dialects.md`
- **Supersedes / Extends**: Extends `ADR-0001` (static typed data modules) and preserves `ADR-0002` (safe tokenized JSX renderer, CSP, and privacy guardrails).

## Context
The Knowledge Base (`/knowledge`) originally modeled every topic as a flat 2-level hierarchy (`Topic -> Sub-Topic`) where each entry held one primary code snippet (`lines` + `rawSnippet`) and an optional non-copyable `example` block (`showCopy={false}`).

Adding dialect-grouped SQL documentation — specifically splitting `SQL` into `SQLite` (with two nested curricula: `Fundamentals` and `Beyond the Basics`), `Postgres SQL` (empty-ready), and `MySQL` (empty-ready) — exposes three architectural constraints:
1. **Optional third level without migrating existing topics**: `Python`, `Terminal`, and `IT Security` must continue working on their existing 2-level (`Topic -> Sub-Topic`) structure without schema migration or forced boilerplate.
2. **Rich multi-block technical entries**: Reference notes such as ranking functions (`ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`) and window frames (`ROWS` vs `RANGE`) require interleaved prose paragraphs with inline code/bold emphasis, subheadings, bullet lists, responsive comparison tables, and **multiple independent copyable code blocks**.
3. **Strict client-side safety & privacy invariants**: All rendering must remain 100% static React JSX with zero `dangerouslySetInnerHTML`, zero raw HTML/Markdown parsing engines, linear-time syntax tokenization, and strict privacy guardrails (zero email-shaped `<local>@<host>.<tld>` literals in data files or built HTML).

## Decision
1. **Optional Level-3 `tracks` Under `KnowledgeSubTopicSchema`**:
   - Extend `KnowledgeSubTopicSchema` with optional `tracks?: KnowledgeTrack[]` (`{ id, label, description? }`, unique kebab-case IDs within a sub-topic).
   - Extend `KnowledgeEntrySchema` with optional `trackId?: string`.
   - Enforce relational consistency inside `KnowledgeTopicSchema.superRefine`:
     - If a referenced sub-topic defines non-empty `tracks` (`tracks.length > 0`), every entry under that sub-topic MUST specify a valid `trackId`.
     - If a referenced sub-topic omits `tracks` (or has `tracks: []`), entries under that sub-topic MUST NOT set `trackId`.
   - Empty-ready dialects (`Postgres SQL`, `MySQL`) omit `tracks` today and render the standard empty state; maintainers can later add either direct entries or nested `tracks` purely inside `src/data/knowledge/sql.ts` with zero UI component changes.
2. **Discriminated-Union `blocks[]` Alongside Backward-Compatible Legacy Fields**:
   - Add optional `blocks?: KnowledgeContentBlock[]` (discriminated on `type`: `"paragraph"`, `"subheading"`, `"list"`, `"table"`, `"code"`) to `KnowledgeEntrySchema`.
   - Make `lines` and `rawSnippet` optional **only** when non-empty `blocks` are provided, preserving legacy shape validation (`lines` and `rawSnippet` required together whenever used, and at least one of legacy code or `blocks` required).
   - Validate `table` rows in `superRefine` so every row's cell count matches `headers.length`.
   - Allow `code` blocks to omit pre-materialized `lines` so modular data files stay concise and readable while `<CodeBlock>` tokenizes safely via linear-time `tokenizeCode()`.
3. **Pure React Inline Formatting & Universal Copyable `<CodeBlock>`**:
   - Render inline `` `code` `` pills and `**bold**` segments strictly via pure string splitting into React elements (zero Markdown libraries, zero HTML parsing, zero `dangerouslySetInnerHTML`).
   - Wrap every table inside an accessible `overflow-x-auto` container (`role="region"`, `tabIndex={0}`, `<th scope="col">`) to prevent document-level horizontal overflow on `390x844` mobile viewports.
   - Enable `showCopy={true}` on **every** rendered `<CodeBlock>` — primary code block, every `blocks[]` entry with `type: "code"`, and legacy `entry.example`.
4. **Modular SQL Data Decomposition & Non-TLD String Samples**:
   - Split SQLite curricula into `src/data/knowledge/sql/sqlite-fundamentals.ts` and `src/data/knowledge/sql/sqlite-beyond-basics.ts`, composed by `src/data/knowledge/sql.ts`.
   - Keep `INSTR`/`SUBSTR` examples free of `<local>@<host>.<tld>` literals by referencing column names (`email`) and domainless handles (`'alex@corp'`, `'ops@internal'`) so the strict PII guard regex stays intact without weakening any test.

## Alternatives Considered
1. **Install MDX / `react-markdown` + `rehype-raw` or `highlight.js`**:
   - *Pros*: Familiar authoring syntax.
   - *Cons*: Adds heavy parser bundles, widens XSS/HTML-injection attack surface against `ADR-0002`, complicates full-content client search indexing across tables/code blocks, and makes schema-level validation of table column counts harder. Rejected.
2. **Flatten Dialects into Top-Level Topics (`SQLite`, `Postgres SQL`, `MySQL`) or Force Tracks on Every Topic**:
   - *Pros*: Avoids optional Level-3 navigation UI.
   - *Cons*: Clutters the Level-1 topic bar beyond the 4 requested topics (`Python`, `Terminal`, `SQL`, `IT Security`) or forces needless migration/churn on existing topics. Rejected.
3. **Pre-Materialize `CodeToken[]` Arrays for Every Line of All ~65 SQLite Entries**:
   - *Pros*: Avoids client-side `tokenizeCode()` work on first mount.
   - *Cons*: Inflates data modules from ~600 readable lines to >5,000 lines of verbose JSON-like objects, hurts maintainability, and increases JS bundle size more than linear-time tokenization costs. Rejected.

## Consequences
- **Positive**:
  - `Python`, `Terminal`, and `IT Security` require zero data edits and immediately gain copyable `Example:` code blocks.
  - `Postgres SQL` and `MySQL` can adopt either nested tracks or direct entries purely via data files.
  - Zod guarantees structural integrity (track membership, unique IDs, table column parity) at module load and build time.
  - Zero new npm runtime dependencies and intact CSP / privacy guardrails.
- **Trade-offs & Risks**:
  - Pure string splitting for `` `code` `` and `**bold**` intentionally avoids full CommonMark nesting (e.g., bold inside code stays literal inside the pill); documented clearly in `src/data/knowledge/README.md`.
  - Expanding `SQL_KEYWORDS` and SQL operators (`<>`, `%`, `-`) in `src/lib/code-tokenizer.ts` must preserve linear-time execution and avoid affecting `bash`/`http`/`python` token boundaries.
- **Compliance / Guardrails**:
  - Enforced by `src/contracts/__tests__/contracts.test.ts` (invalid `trackId`, stray `trackId`, mismatched table rows, legacy compatibility), `src/lib/__tests__/site-config-and-tokenizer.test.ts` (round-trip & linear-time adversarial check), `src/__tests__/privacy-and-security-guard.test.ts` (zero email literals, zero raw HTML sinks, zero raw Tailwind palette classes), and Playwright E2E multi-viewport Light/Dark `@axe-core` audits.
