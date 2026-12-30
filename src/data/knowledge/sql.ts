import {
  KnowledgeTopicSchema,
  type KnowledgeTopic,
} from "@/contracts/knowledge";
import { sqliteBeyondBasicsEntries } from "@/data/knowledge/sql/sqlite-beyond-basics";
import { sqliteFundamentalsEntries } from "@/data/knowledge/sql/sqlite-fundamentals";

export const sqlTopic: KnowledgeTopic = KnowledgeTopicSchema.parse({
  id: "sql",
  label: "SQL",
  summary:
    "Dialect-organized SQL references covering SQLite fundamentals and advanced patterns, with empty-ready tracks for Postgres SQL and MySQL.",
  subTopics: [
    {
      id: "sqlite",
      label: "SQLite",
      description:
        "Curated SQLite query fundamentals, window functions, CTEs, date/time helpers, and analytical patterns.",
      tracks: [
        {
          id: "fundamentals",
          label: "Fundamentals",
          description:
            "Core SELECT syntax, filtering, joins, aggregates, dates, arithmetic, and window functions.",
        },
        {
          id: "beyond-the-basics",
          label: "Beyond the Basics",
          description:
            "Analytical window patterns, recursive CTEs, set operations, pivoting, strings, and conditional helpers.",
        },
      ],
    },
    {
      id: "postgres-sql",
      label: "Postgres SQL",
      description:
        "Empty-ready dialect shelf for PostgreSQL queries, JSONB, indexing, and RLS notes.",
    },
    {
      id: "mysql",
      label: "MySQL",
      description:
        "Empty-ready dialect shelf for MySQL syntax, window functions, and operational queries.",
    },
  ],
  entries: [...sqliteFundamentalsEntries, ...sqliteBeyondBasicsEntries],
});
