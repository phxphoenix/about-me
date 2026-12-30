import { describe, expect, it } from "vitest";
import type { KnowledgeEntry } from "@/contracts/knowledge";
import { filterKnowledgeEntries } from "@/features/knowledge/lib/filter-entries";
import { joinCodeLines, tokenizeCode } from "@/lib/code-tokenizer";
import { isSafeHttpsUrl, primaryNavItems, siteConfig } from "@/lib/site-config";
import { parseThemeMode } from "@/lib/theme";

describe("siteConfig", () => {
  it("locks canonical public URLs and all 4 live Agensi pack URLs", () => {
    expect(siteConfig.agensiUrl).toBe("https://agensi.io/creators/phxphoenix");
    expect(siteConfig.githubUrl).toBe("https://github.com/phxphoenix");
    expect(siteConfig.aboutMeRepoUrl).toBe(
      "https://github.com/phxphoenix/about-me"
    );
    expect(siteConfig.linkedinUrl).toBe(
      "https://www.linkedin.com/in/micha%C5%82-pasikowski-56b691171/"
    );

    const packUrls = Object.values(siteConfig.agensiPackUrls);
    expect(packUrls).toHaveLength(4);
    for (const url of packUrls) {
      expect(url.startsWith("https://agensi.io/skills/")).toBe(true);
    }
  });

  it("labels root route as Home (never Hero Hub)", () => {
    expect(primaryNavItems[0]).toEqual({ href: "/", label: "Home" });
    expect(primaryNavItems.map((item) => item.label)).not.toContain("Hero Hub");
  });

  it("validates https URLs strictly", () => {
    expect(isSafeHttpsUrl("https://agensi.io/creators/phxphoenix")).toBe(true);
    expect(isSafeHttpsUrl("http://agensi.io/creators/phxphoenix")).toBe(false);
    expect(isSafeHttpsUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpsUrl("mailto:test@example.com")).toBe(false);
    expect(isSafeHttpsUrl("not a url")).toBe(false);
  });
});

describe("parseThemeMode", () => {
  it("returns dark only for exact string 'dark' and defaults to light", () => {
    expect(parseThemeMode("dark")).toBe("dark");
    expect(parseThemeMode("light")).toBe("light");
    expect(parseThemeMode(null)).toBe("light");
    expect(parseThemeMode("system")).toBe("light");
  });
});

describe("tokenizeCode", () => {
  it("round-trips SQL, Python, bash, and HTTP snippets cleanly without HTML mutation", () => {
    const sql = "SELECT dept, COUNT(*) AS total FROM logs -- active rows";
    const sqlLines = tokenizeCode(sql, "sql");
    expect(joinCodeLines(sqlLines)).toBe(sql);
    expect(sqlLines[0]?.tokens.some((t) => t.kind === "keyword" && t.value === "SELECT")).toBe(true);
    expect(sqlLines[0]?.tokens.some((t) => t.kind === "comment")).toBe(true);

    const bash = "grep -rn 'timeout' ./logs # inspect errors";
    const bashLines = tokenizeCode(bash, "bash");
    expect(joinCodeLines(bashLines)).toBe(bash);
    expect(bashLines[0]?.tokens.some((t) => t.kind === "command" && t.value === "grep")).toBe(true);
    expect(bashLines[0]?.tokens.some((t) => t.kind === "flag" && t.value === "-rn")).toBe(true);
    expect(bashLines[0]?.tokens.some((t) => t.kind === "string")).toBe(true);

    const xssPayload = "<script>alert('xss')</script>";
    const xssLines = tokenizeCode(xssPayload, "text");
    expect(joinCodeLines(xssLines)).toBe(xssPayload);
    expect(xssLines[0]?.tokens).toEqual([{ kind: "plain", value: xssPayload }]);
  });

  it("handles escaped quotes and unclosed backslash-heavy strings in linear time", () => {
    const escaped = `print("hello \\"world\\"")`;
    const escapedLines = tokenizeCode(escaped, "python");
    expect(joinCodeLines(escapedLines)).toBe(escaped);
    expect(escapedLines[0]?.tokens.some((t) => t.kind === "string")).toBe(true);

    const singleEscaped = `echo 'it\\'s ok'`;
    const singleLines = tokenizeCode(singleEscaped, "bash");
    expect(joinCodeLines(singleLines)).toBe(singleEscaped);
    expect(singleLines[0]?.tokens.some((t) => t.kind === "string")).toBe(true);

    const adversarial = `"${"\\".repeat(500)}`;
    const start = performance.now();
    const lines = tokenizeCode(adversarial, "python");
    const elapsedMs = performance.now() - start;
    expect(joinCodeLines(lines)).toBe(adversarial);
    expect(elapsedMs).toBeLessThan(200);
  });

  it("tokenizes expanded SQLite keywords and SQL-scoped operators without regressing bash/http", () => {
    const sqliteQuery = [
      "WITH RECURSIVE seq(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n <> 10)",
      "SELECT n, ROW_NUMBER() OVER (PARTITION BY n % 2 ORDER BY n - 1 ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS rn,",
      "  STRFTIME('%Y-%m', '2026-01-15'), JULIANDAY('2026-01-15'), COALESCE(NULLIF(n, 0), IIF(n > 5, 1, 0))",
      "FROM seq EXCEPT SELECT 2 INTERSECT SELECT 3; -- trailing comment",
    ].join("\n");

    const lines = tokenizeCode(sqliteQuery, "sql");
    expect(joinCodeLines(lines)).toBe(sqliteQuery);

    const allTokens = lines.flatMap((line) => line.tokens);
    for (const kw of [
      "WITH",
      "RECURSIVE",
      "UNION",
      "ALL",
      "ROW_NUMBER",
      "OVER",
      "PARTITION",
      "ROWS",
      "BETWEEN",
      "UNBOUNDED",
      "PRECEDING",
      "CURRENT",
      "ROW",
      "STRFTIME",
      "JULIANDAY",
      "COALESCE",
      "NULLIF",
      "IIF",
      "EXCEPT",
      "INTERSECT",
    ]) {
      expect(
        allTokens.some((t) => t.kind === "keyword" && t.value === kw),
        `Expected SQL keyword ${kw}`
      ).toBe(true);
    }

    for (const op of ["<>", "%", "-"]) {
      expect(
        allTokens.some((t) => t.kind === "operator" && t.value === op),
        `Expected SQL operator ${op}`
      ).toBe(true);
    }

    expect(
      allTokens.some(
        (t) => t.kind === "comment" && t.value === "-- trailing comment"
      )
    ).toBe(true);

    // Ensure bash flags and http headers are unaffected by SQL-scoped operators
    const bash = "grep -rn --exclude-dir=node_modules 'needle' src/";
    const bashTokens = tokenizeCode(bash, "bash").flatMap((l) => l.tokens);
    expect(
      bashTokens.some((t) => t.kind === "flag" && t.value === "-rn")
    ).toBe(true);
    expect(
      bashTokens.some((t) => t.kind === "flag" && t.value === "--exclude-dir")
    ).toBe(true);

    const http = "Content-Security-Policy: default-src 'self'";
    const httpTokens = tokenizeCode(http, "http").flatMap((l) => l.tokens);
    expect(
      httpTokens.some(
        (t) => t.kind === "identifier" && t.value === "Content-Security-Policy"
      )
    ).toBe(true);

    // Linear-time adversarial SQL input
    const adversarialSql = `SELECT ${"a <> b % c - d + ".repeat(400)}1;`;
    const start = performance.now();
    const advLines = tokenizeCode(adversarialSql, "sql");
    const elapsedMs = performance.now() - start;
    expect(joinCodeLines(advLines)).toBe(adversarialSql);
    expect(elapsedMs).toBeLessThan(200);
  });
});

describe("filterKnowledgeEntries", () => {
  const entries: KnowledgeEntry[] = [
    {
      id: "legacy-python",
      subTopicId: "fundamentals",
      leadIn: "Safely read dictionary values",
      language: "python",
      lines: [{ tokens: [{ kind: "plain", value: "value = cfg.get('port', 3000)" }] }],
      rawSnippet: "value = cfg.get('port', 3000)",
      notes: ["Avoids KeyError when a key is absent."],
      example: {
        label: "Example:",
        lines: [{ tokens: [{ kind: "plain", value: "3000" }] }],
        rawSnippet: "3000",
      },
      tags: ["dict", "defaults"],
    },
    {
      id: "rich-sqlite-window",
      subTopicId: "sqlite",
      trackId: "fundamentals",
      leadIn: "Define window frames with ROWS and RANGE",
      language: "sql",
      blocks: [
        {
          type: "paragraph",
          text: "Use julianday(date) when computing rolling date windows in SQLite.",
        },
        {
          type: "subheading",
          text: "Boundary options",
        },
        {
          type: "list",
          items: ["UNBOUNDED PRECEDING anchors the frame to the partition start."],
        },
        {
          type: "table",
          caption: "Frame boundary keywords",
          headers: ["Clause", "Meaning"],
          rows: [["n FOLLOWING", "Includes n rows after the current row"]],
        },
        {
          type: "code",
          label: "7-day moving average",
          rawSnippet:
            "SELECT AVG(revenue) OVER (ORDER BY julianday(day) RANGE BETWEEN 6 PRECEDING AND CURRENT ROW) FROM sales;",
        },
      ],
      tags: ["window", "frames"],
    },
  ];

  it("returns a shallow copy when the query is blank", () => {
    const result = filterKnowledgeEntries(entries, "   ");
    expect(result).toHaveLength(2);
    expect(result).not.toBe(entries);
  });

  it("matches case-insensitively across rich paragraph, subheading, list, table, and code blocks", () => {
    expect(
      filterKnowledgeEntries(entries, "rolling date windows").map((e) => e.id)
    ).toEqual(["rich-sqlite-window"]);
    expect(
      filterKnowledgeEntries(entries, "boundary options").map((e) => e.id)
    ).toEqual(["rich-sqlite-window"]);
    expect(
      filterKnowledgeEntries(entries, "partition start").map((e) => e.id)
    ).toEqual(["rich-sqlite-window"]);
    expect(
      filterKnowledgeEntries(entries, "frame boundary keywords").map((e) => e.id)
    ).toEqual(["rich-sqlite-window"]);
    expect(
      filterKnowledgeEntries(entries, "n following").map((e) => e.id)
    ).toEqual(["rich-sqlite-window"]);
    expect(
      filterKnowledgeEntries(entries, "7-day moving average").map((e) => e.id)
    ).toEqual(["rich-sqlite-window"]);
    expect(
      filterKnowledgeEntries(entries, "RANGE BETWEEN 6 PRECEDING").map((e) => e.id)
    ).toEqual(["rich-sqlite-window"]);
    expect(
      filterKnowledgeEntries(entries, "keyerror").map((e) => e.id)
    ).toEqual(["legacy-python"]);
  });
});
