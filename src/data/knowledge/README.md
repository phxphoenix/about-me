# Knowledge Base Authoring Guide

Every topic on `/knowledge` is powered by a single typed data file in this directory:

- `python.ts` — **Python** (`id: "python"`)
- `terminal.ts` — **Terminal** (`id: "terminal"`)
- `sql.ts` — **SQL** (`id: "sql"`)
- `it-security.ts` — **IT Security** (`id: "security"`)

You never need to edit React components or styling to add a new note or sub-topic.

## Add a New Note in 30 Seconds

1. Open the matching topic file (for example `src/data/knowledge/python.ts`).
2. Append a new object to the `entries` array:

```ts
{
  id: "py-dict-get", // unique kebab-case ID within this topic
  subTopicId: "logic-and-flow", // must match one of the topic's subTopics[].id values
  leadIn: "Read optional dictionary keys safely without raising KeyError.",
  language: "python", // "python" | "bash" | "sql" | "http" | "text"
  lines: [
    {
      tokens: [
        { kind: "identifier", value: "role" },
        { kind: "plain", value: " " },
        { kind: "pill", value: "=" },
        { kind: "plain", value: " " },
        { kind: "identifier", value: "profile" },
        { kind: "punctuation", value: "." },
        { kind: "keyword", value: "get" },
        { kind: "punctuation", value: "(" },
        { kind: "string", value: "\"role\"" },
        { kind: "punctuation", value: ", " },
        { kind: "string", value: "\"viewer\"" },
        { kind: "punctuation", value: ")" },
      ],
    },
  ],
  rawSnippet: "role = profile.get(\"role\", \"viewer\")",
  notes: [
    "Use `.get()` to return a safe fallback instead of raising `KeyError`.",
  ],
  example: {
    label: "Example:",
    lines: [
      {
        tokens: [
          { kind: "plain", value: "{}.get(\"role\", \"viewer\")  " },
          { kind: "comment", value: "# -> 'viewer'" },
        ],
      },
    ],
    rawSnippet: "{}.get(\"role\", \"viewer\")  # -> 'viewer'",
  },
  tags: ["dict", "get", "fallback"],
}
```

3. Run `npm.cmd run test` and `npm.cmd run build` (or `npm test` / `npm run build` on Linux/macOS).

The new note automatically appears under its topic/sub-topic tab, renders safe syntax-highlighted tokens with 1-click Copy, and is immediately searchable via **Search Information**.

## Add a New Sub-Topic

Add an item to `subTopics` in the topic file:

```ts
{
  id: "data-cleaning",
  label: "Data Cleaning",
  description: "Optional short subtitle shown for context.",
}
```

Sub-topics with zero entries are supported out of the box and render a clean empty-ready state until you publish your first note.

## Quick Tips

- **Inline code pills in notes**: Wrap short operators or flags in backticks (e.g., `` "`+`" ``, `` "`-I`" ``) inside `notes` strings — they render safely as inline monospace pills.
- **Fast tokenization**: If you prefer not to hand-write `lines`, you can call `tokenizeCode(rawSnippet, language)` from `@/lib/code-tokenizer` to generate `lines` automatically, or hand-author tokens when you want explicit `{ kind: "pill", value: "+" }` highlights.
- **Schema safety**: Each topic file runs `KnowledgeTopicSchema.parse(...)` at module load, so unknown `subTopicId` values or duplicate entry IDs fail fast during tests and build.
