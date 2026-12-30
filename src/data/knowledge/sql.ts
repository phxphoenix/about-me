import {
  KnowledgeTopicSchema,
  type KnowledgeTopic,
} from "@/contracts/knowledge";

export const sqlTopic: KnowledgeTopic = KnowledgeTopicSchema.parse({
  id: "sql",
  label: "SQL",
  summary:
    "Clear relational queries for auditing logs, grouping operational totals, and ranking records.",
  subTopics: [
    {
      id: "query-patterns",
      label: "Query Patterns",
      description: "Filtering, grouping, and threshold checks.",
    },
    {
      id: "window-functions",
      label: "Window Functions",
      description: "Ranking and per-group analytics without collapsing rows.",
    },
  ],
  entries: [
    {
      id: "sql-group-having",
      subTopicId: "query-patterns",
      leadIn: "Count records per category and keep only groups meeting a threshold.",
      language: "sql",
      lines: [
        {
          tokens: [
            { kind: "keyword", value: "SELECT" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "team" },
            { kind: "punctuation", value: ", " },
            { kind: "keyword", value: "COUNT" },
            { kind: "punctuation", value: "(" },
            { kind: "pill", value: "*" },
            { kind: "punctuation", value: ") " },
            { kind: "keyword", value: "AS" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "releases" },
          ],
        },
        {
          tokens: [
            { kind: "keyword", value: "FROM" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "deployments" },
          ],
        },
        {
          tokens: [
            { kind: "keyword", value: "WHERE" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "status" },
            { kind: "plain", value: " " },
            { kind: "pill", value: "=" },
            { kind: "plain", value: " " },
            { kind: "string", value: "'succeeded'" },
          ],
        },
        {
          tokens: [
            { kind: "keyword", value: "GROUP BY" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "team" },
          ],
        },
        {
          tokens: [
            { kind: "keyword", value: "HAVING" },
            { kind: "plain", value: " " },
            { kind: "keyword", value: "COUNT" },
            { kind: "punctuation", value: "(" },
            { kind: "pill", value: "*" },
            { kind: "punctuation", value: ") " },
            { kind: "pill", value: ">=" },
            { kind: "plain", value: " " },
            { kind: "number", value: "5" },
            { kind: "punctuation", value: ";  " },
            { kind: "comment", value: "-- filter grouped totals" },
          ],
        },
      ],
      rawSnippet:
        "SELECT team, COUNT(*) AS releases\nFROM deployments\nWHERE status = 'succeeded'\nGROUP BY team\nHAVING COUNT(*) >= 5;  -- filter grouped totals",
      notes: [
        "`WHERE` filters individual rows before grouping; `HAVING` filters grouped totals afterward.",
        "Select explicit columns instead of `SELECT *` to keep output predictable.",
      ],
      example: {
        label: "Example:",
        lines: [
          {
            tokens: [
              { kind: "plain", value: "team       | releases" },
            ],
          },
          {
            tokens: [
              { kind: "plain", value: "-----------+---------" },
            ],
          },
          {
            tokens: [
              { kind: "plain", value: "platform   | 14" },
            ],
          },
          {
            tokens: [
              { kind: "plain", value: "compliance | 7" },
            ],
          },
        ],
        rawSnippet:
          "team       | releases\n-----------+---------\nplatform   | 14\ncompliance | 7",
      },
      tags: ["select", "where", "group by", "having", "count", "aggregate"],
    },
    {
      id: "sql-row-number-latest",
      subTopicId: "window-functions",
      leadIn: "Pick the most recent record per group using ROW_NUMBER().",
      language: "sql",
      lines: [
        {
          tokens: [
            { kind: "keyword", value: "SELECT" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "project_id" },
            { kind: "punctuation", value: ", " },
            { kind: "identifier", value: "updated_at" },
            { kind: "punctuation", value: "," },
          ],
        },
        {
          tokens: [
            { kind: "plain", value: "  " },
            { kind: "keyword", value: "ROW_NUMBER" },
            { kind: "punctuation", value: "() " },
            { kind: "keyword", value: "OVER" },
            { kind: "punctuation", value: " (" },
            { kind: "keyword", value: "PARTITION BY" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "project_id" },
            { kind: "plain", value: " " },
            { kind: "keyword", value: "ORDER BY" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "updated_at" },
            { kind: "plain", value: " " },
            { kind: "keyword", value: "DESC" },
            { kind: "punctuation", value: ") " },
            { kind: "keyword", value: "AS" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "rn" },
          ],
        },
        {
          tokens: [
            { kind: "keyword", value: "FROM" },
            { kind: "plain", value: " " },
            { kind: "identifier", value: "audit_events" },
            { kind: "punctuation", value: ";" },
          ],
        },
      ],
      rawSnippet:
        "SELECT project_id, updated_at,\n  ROW_NUMBER() OVER (PARTITION BY project_id ORDER BY updated_at DESC) AS rn\nFROM audit_events;",
      notes: [
        "Wrap the query in a CTE and filter `WHERE rn = 1` to keep only the latest row per group.",
        "Unlike `GROUP BY`, window functions keep all row columns available without extra joins.",
      ],
      example: {
        label: "Example:",
        lines: [
          {
            tokens: [
              { kind: "keyword", value: "WITH" },
              { kind: "plain", value: " " },
              { kind: "identifier", value: "ranked" },
              { kind: "plain", value: " " },
              { kind: "keyword", value: "AS" },
              { kind: "plain", value: " (...) " },
              { kind: "keyword", value: "SELECT" },
              { kind: "plain", value: " * " },
              { kind: "keyword", value: "FROM" },
              { kind: "plain", value: " " },
              { kind: "identifier", value: "ranked" },
              { kind: "plain", value: " " },
              { kind: "keyword", value: "WHERE" },
              { kind: "plain", value: " " },
              { kind: "identifier", value: "rn" },
              { kind: "plain", value: " " },
              { kind: "pill", value: "=" },
              { kind: "plain", value: " " },
              { kind: "number", value: "1" },
              { kind: "punctuation", value: ";" },
            ],
          },
        ],
        rawSnippet:
          "WITH ranked AS (...) SELECT * FROM ranked WHERE rn = 1;",
      },
      tags: ["window", "row_number", "partition by", "order by", "cte", "latest"],
    },
  ],
});
