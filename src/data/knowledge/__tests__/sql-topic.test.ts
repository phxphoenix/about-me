import { describe, expect, it } from "vitest";
import { KnowledgeTopicSchema } from "@/contracts/knowledge";
import { sqlTopic } from "@/data/knowledge/sql";

function collectEntryText(entry: (typeof sqlTopic.entries)[number]): string {
  const parts: string[] = [entry.leadIn, ...entry.tags];
  if (entry.rawSnippet) parts.push(entry.rawSnippet);
  if (entry.notes) parts.push(...entry.notes);
  if (entry.example) parts.push(entry.example.rawSnippet);
  for (const block of entry.blocks ?? []) {
    if (block.type === "paragraph" || block.type === "subheading") {
      parts.push(block.text);
    } else if (block.type === "list") {
      parts.push(...block.items);
    } else if (block.type === "table") {
      if (block.caption) parts.push(block.caption);
      parts.push(...block.headers, ...block.rows.flat());
    } else if (block.type === "code") {
      if (block.label) parts.push(block.label);
      parts.push(block.rawSnippet);
    }
  }
  return parts.join("\n").toUpperCase();
}

describe("SQL Topic 3-Dialect Data Module (AC-1, AC-2, AC-3, AC-7)", () => {
  it("validates against KnowledgeTopicSchema and exposes SQLite, Postgres SQL, and MySQL in order", () => {
    const parsed = KnowledgeTopicSchema.parse(sqlTopic);
    expect(parsed.id).toBe("sql");
    expect(parsed.label).toBe("SQL");

    expect(parsed.subTopics.map((s) => s.id)).toEqual([
      "sqlite",
      "postgres-sql",
      "mysql",
    ]);
    expect(parsed.subTopics.map((s) => s.label)).toEqual([
      "SQLite",
      "Postgres SQL",
      "MySQL",
    ]);
  });

  it("defines Fundamentals and Beyond the Basics tracks under SQLite and keeps Postgres SQL & MySQL empty-ready", () => {
    const sqlite = sqlTopic.subTopics.find((s) => s.id === "sqlite");
    const postgres = sqlTopic.subTopics.find((s) => s.id === "postgres-sql");
    const mysql = sqlTopic.subTopics.find((s) => s.id === "mysql");

    expect(sqlite?.tracks?.map((t) => t.id)).toEqual([
      "fundamentals",
      "beyond-the-basics",
    ]);
    expect(sqlite?.tracks?.map((t) => t.label)).toEqual([
      "Fundamentals",
      "Beyond the Basics",
    ]);

    expect(postgres?.tracks).toBeUndefined();
    expect(mysql?.tracks).toBeUndefined();

    expect(
      sqlTopic.entries.filter((e) => e.subTopicId === "postgres-sql")
    ).toHaveLength(0);
    expect(
      sqlTopic.entries.filter((e) => e.subTopicId === "mysql")
    ).toHaveLength(0);
  });

  it("contains 42 SQLite Fundamentals and 23 SQLite Beyond the Basics entries with unique IDs and non-empty code blocks", () => {
    const fundamentals = sqlTopic.entries.filter(
      (e) => e.subTopicId === "sqlite" && e.trackId === "fundamentals"
    );
    const beyond = sqlTopic.entries.filter(
      (e) => e.subTopicId === "sqlite" && e.trackId === "beyond-the-basics"
    );

    expect(fundamentals).toHaveLength(42);
    expect(beyond).toHaveLength(23);
    expect(sqlTopic.entries).toHaveLength(65);

    const uniqueIds = new Set(sqlTopic.entries.map((e) => e.id));
    expect(uniqueIds.size).toBe(sqlTopic.entries.length);

    for (const entry of sqlTopic.entries) {
      const codeBlocks = (entry.blocks ?? []).filter((b) => b.type === "code");
      const hasCode =
        codeBlocks.length > 0 || Boolean(entry.rawSnippet?.trim());
      expect(hasCode, `entry ${entry.id} must include at least one code block`).toBe(
        true
      );
      for (const codeBlock of codeBlocks) {
        expect(
          codeBlock.rawSnippet.trim().length,
          `entry ${entry.id} code block must be non-empty`
        ).toBeGreaterThan(0);
      }
    }
  });

  it("covers the complete SQLite Fundamentals and Beyond the Basics curriculum keywords", () => {
    const fundamentalsCorpus = sqlTopic.entries
      .filter((e) => e.trackId === "fundamentals")
      .map(collectEntryText)
      .join("\n");

    const requiredFundamentals = [
      "ROWS",
      "RANGE",
      "NTILE",
      "ROW_NUMBER",
      "RANK",
      "DENSE_RANK",
      "LAG",
      "LEAD",
      "WITH",
      "UNION ALL",
      "HAVING",
      "GROUP BY",
      "STRFTIME",
      "JULIANDAY",
      "LIKE",
      "BETWEEN",
      "IS NULL",
      "DISTINCT",
    ];
    for (const keyword of requiredFundamentals) {
      expect(
        fundamentalsCorpus,
        `Fundamentals should cover ${keyword}`
      ).toContain(keyword);
    }

    const beyondCorpus = sqlTopic.entries
      .filter((e) => e.trackId === "beyond-the-basics")
      .map(collectEntryText)
      .join("\n");

    const requiredBeyond = [
      "WITH RECURSIVE",
      "EXCEPT",
      "INTERSECT",
      "COALESCE",
      "NULLIF",
      "IIF",
      "INSTR",
      "SUBSTR",
      "TRIM",
      "LTRIM",
      "RTRIM",
      "REPLACE",
      "CASE",
    ];
    for (const keyword of requiredBeyond) {
      expect(
        beyondCorpus,
        `Beyond the Basics should cover ${keyword}`
      ).toContain(keyword);
    }
  });

  it("accepts future Postgres SQL nested tracks and MySQL direct entries purely via data (AC-3)", () => {
    const extended = KnowledgeTopicSchema.parse({
      ...sqlTopic,
      subTopics: sqlTopic.subTopics.map((sub) =>
        sub.id === "postgres-sql"
          ? {
              ...sub,
              tracks: [
                { id: "fundamentals", label: "Fundamentals" },
                { id: "beyond-the-basics", label: "Beyond the Basics" },
              ],
            }
          : sub
      ),
      entries: [
        ...sqlTopic.entries,
        {
          id: "pg-f-returning",
          subTopicId: "postgres-sql",
          trackId: "fundamentals",
          leadIn: "Return inserted rows with `RETURNING`.",
          language: "sql",
          blocks: [
            {
              type: "code",
              rawSnippet:
                "INSERT INTO tasks (title) VALUES ('Audit') RETURNING id, title;",
            },
          ],
          tags: ["postgres", "returning"],
        },
        {
          id: "mysql-limit",
          subTopicId: "mysql",
          leadIn: "Paginate rows in MySQL with `LIMIT` and `OFFSET`.",
          language: "sql",
          blocks: [
            {
              type: "code",
              rawSnippet: "SELECT id, name FROM accounts LIMIT 20 OFFSET 40;",
            },
          ],
          tags: ["mysql", "limit"],
        },
      ],
    });

    expect(extended.entries).toHaveLength(67);
  });
});
