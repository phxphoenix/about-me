# Knowledge Base Authoring Guide

Every topic on `/knowledge` is powered by typed data modules in this directory:

- `python.ts` — **Python** (`id: "python"`)
- `terminal.ts` — **Terminal** (`id: "terminal"`)
- `sql.ts` — **SQL** (`id: "sql"`, composing `sql/sqlite-fundamentals.ts` and `sql/sqlite-beyond-basics.ts`)
- `it-security.ts` — **IT Security** (`id: "security"`)

You never need to edit React components or styling to add a new note, sub-topic, or nested track.

## 1. Rich Multi-Block Note Format (`blocks[]`)

Prefer the `blocks[]` format for new notes (especially multi-step SQL or reference guides). Each `code` block is automatically syntax-highlighted via `tokenizeCode()` and receives its own top-right **Copy** button:

```ts
{
  id: "sqlite-f-example", // unique kebab-case ID within this topic
  subTopicId: "sqlite", // must match one of the topic's subTopics[].id values
  trackId: "fundamentals", // required ONLY when the sub-topic defines tracks[]
  leadIn: "Filter grouped totals with `HAVING`.",
  language: "sql", // "python" | "bash" | "sql" | "http" | "text"
  blocks: [
    {
      type: "paragraph",
      text: "Use `WHERE` before grouping and **HAVING** after `GROUP BY`.",
    },
    {
      type: "subheading",
      text: "Clause comparison",
    },
    {
      type: "list",
      items: [
        "`WHERE` filters individual input rows.",
        "`HAVING` filters aggregated group rows.",
      ],
    },
    {
      type: "table",
      caption: "WHERE vs HAVING",
      headers: ["Clause", "Runs", "Can use aggregates"],
      rows: [
        ["`WHERE`", "Before `GROUP BY`", "No"],
        ["`HAVING`", "After `GROUP BY`", "Yes"],
      ],
    },
    {
      type: "code",
      label: "Grouped threshold query:",
      rawSnippet:
        "SELECT team, COUNT(*) AS releases\nFROM deployments\nGROUP BY team\nHAVING COUNT(*) >= 5;",
    },
  ],
  tags: ["sql", "group by", "having"],
}
```

> Legacy single-snippet entries (`lines` + `rawSnippet` + optional `notes` / `example`) remain 100% supported for `Python`, `Terminal`, and `IT Security`. Both primary and `Example:` code blocks automatically render a **Copy** button.

## 2. Optional 3-Level Hierarchy (`tracks` & `trackId`)

Any sub-topic may optionally define nested `tracks` (for example, `SQLite` defines `Fundamentals` and `Beyond the Basics`):

```ts
{
  id: "postgres-sql",
  label: "Postgres SQL",
  description: "PostgreSQL queries, JSONB, indexing, and RLS notes.",
  tracks: [
    { id: "fundamentals", label: "Fundamentals" },
    { id: "beyond-the-basics", label: "Beyond the Basics" },
  ],
}
```

- When a sub-topic defines `tracks`, `KnowledgeExplorer` automatically renders the Level-3 segmented track switcher and requires every entry under that sub-topic to specify a matching `trackId`.
- When a sub-topic has **no** `tracks`, omit `trackId` on its entries (2-level mode).

## 3. Populating `Postgres SQL` or `MySQL` (Zero UI Edits)

Both `postgres-sql` and `mysql` in `src/data/knowledge/sql.ts` ship empty-ready and display `"Ready for future notes"`. To populate either dialect later:

1. **Direct entries (2-level)**: Create `src/data/knowledge/sql/mysql-entries.ts` exporting entries with `subTopicId: "mysql"` (no `trackId`), and spread them into `entries` in `src/data/knowledge/sql.ts`.
2. **Tracked curriculum (3-level)**: Add `tracks: [{ id: "fundamentals", label: "Fundamentals" }, ...]` to the `postgres-sql` (or `mysql`) sub-topic in `src/data/knowledge/sql.ts`, create data modules with `subTopicId: "postgres-sql"` and `trackId: "fundamentals"`, and spread them into `entries`.
3. Run `npm.cmd run test` and `npm.cmd run build` (or `npm test` / `npm run build` on Linux/macOS).

## 4. Authoring Guardrails & Quick Tips

- **Inline formatting (non-nested)**: Inside `leadIn`, `paragraph`, `list`, `table` cells, and `notes`, wrap short tokens in backticks (`` `ROWS` ``) for monospace code pills or `**double asterisks**` for bold emphasis. Do not nest backticks inside bold or vice versa.
- **Zero raw HTML**: All prose, tables, and code tokens render strictly as escaped React JSX nodes (never `dangerouslySetInnerHTML`).
- **Strict privacy / non-TLD rule**: Never write email-shaped `<local>@<host>.<tld>` literals (even fake ones like `user@domain.com`) in sample SQL or tables — `privacy-and-security-guard.test.ts` blocks all email patterns across `src/data/**` and built HTML. Reference an `email` column or use domainless handles such as `'alex@corp'` or `'ops@internal'`.
- **Schema safety**: Every topic file runs `KnowledgeTopicSchema.parse(...)` at module load, so unknown `subTopicId` values, missing/invalid `trackId` values, mismatched table row widths, or duplicate entry IDs fail fast during tests and build.
