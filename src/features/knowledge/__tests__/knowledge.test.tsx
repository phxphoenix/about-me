import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  KnowledgeTopicSchema,
  type KnowledgeEntry,
  type KnowledgeTopic,
} from "@/contracts/knowledge";
import { knowledgeTopics } from "@/data/knowledge";
import { filterKnowledgeEntries } from "@/features/knowledge/lib/filter-entries";
import { KnowledgeExplorer } from "@/features/knowledge/components/knowledge-explorer";

describe("Knowledge Base data modules (AC-1, AC-2, AC-3, AC-7)", () => {
  it("exports 4 validated topics: 2 seed entries each for Python/Terminal/IT Security and 65 SQLite entries under SQL", () => {
    expect(knowledgeTopics).toHaveLength(4);
    expect(knowledgeTopics.map((topic) => topic.label)).toEqual([
      "Python",
      "Terminal",
      "SQL",
      "IT Security",
    ]);

    for (const topic of knowledgeTopics) {
      const parsed = KnowledgeTopicSchema.parse(topic);
      expect(parsed.subTopics.length).toBeGreaterThanOrEqual(2);

      if (parsed.id === "sql") {
        expect(parsed.subTopics.map((s) => s.label)).toEqual([
          "SQLite",
          "Postgres SQL",
          "MySQL",
        ]);
        expect(parsed.entries).toHaveLength(65);
      } else {
        expect(parsed.entries).toHaveLength(2);
      }
    }
  });

  it("supports adding a new entry purely via data without editing UI components (AC-9)", async () => {
    const user = userEvent.setup();
    const pythonTopic = knowledgeTopics.find((t) => t.id === "python");
    expect(pythonTopic).toBeDefined();

    const customEntry: KnowledgeEntry = {
      id: "py-custom-comprehension",
      subTopicId: pythonTopic!.subTopics[0]!.id,
      leadIn: "Build a filtered list in one readable expression.",
      language: "python",
      lines: [
        {
          tokens: [
            { kind: "identifier", value: "evens" },
            { kind: "plain", value: " " },
            { kind: "pill", value: "=" },
            { kind: "plain", value: " [n " },
            { kind: "keyword", value: "for" },
            { kind: "plain", value: " n " },
            { kind: "keyword", value: "in" },
            { kind: "plain", value: " nums " },
            { kind: "keyword", value: "if" },
            { kind: "plain", value: " n % 2 == 0]" },
          ],
        },
      ],
      rawSnippet: "evens = [n for n in nums if n % 2 == 0]",
      notes: ["Keep comprehensions short; switch to a `for` loop if nested."],
      tags: ["comprehension", "custom-ac9"],
    };

    const extendedTopic: KnowledgeTopic = KnowledgeTopicSchema.parse({
      ...pythonTopic!,
      entries: [...pythonTopic!.entries, customEntry],
    });

    const customTopics = knowledgeTopics.map((t) =>
      t.id === "python" ? extendedTopic : t
    );

    render(<KnowledgeExplorer topics={customTopics} />);

    expect(
      screen.getByText("Build a filtered list in one readable expression.")
    ).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/search information/i);
    await user.type(searchInput, "custom-ac9");

    expect(
      screen.getByText("Build a filtered list in one readable expression.")
    ).toBeInTheDocument();
  });
});

describe("filterKnowledgeEntries pure helper (AC-7)", () => {
  const sampleEntries: KnowledgeEntry[] = [
    {
      id: "entry-alpha",
      subTopicId: "fundamentals",
      leadIn: "Combine or repeat Python lists with operators.",
      language: "python",
      lines: [
        {
          tokens: [
            { kind: "identifier", value: "merged" },
            { kind: "plain", value: " = list1 " },
            { kind: "pill", value: "+" },
            { kind: "plain", value: " list2" },
          ],
        },
      ],
      rawSnippet: "merged = list1 + list2",
      notes: ["Use `+` to concatenate two lists."],
      example: {
        label: "Example:",
        lines: [{ tokens: [{ kind: "plain", value: "[1, 2] + [3]  # [1, 2, 3]" }] }],
        rawSnippet: "[1, 2] + [3]  # [1, 2, 3]",
      },
      tags: ["list", "concat"],
    },
    {
      id: "entry-beta",
      subTopicId: "fundamentals",
      leadIn: "Inspect HTTP security headers with curl.",
      language: "http",
      lines: [
        {
          tokens: [
            { kind: "command", value: "curl" },
            { kind: "plain", value: " " },
            { kind: "flag", value: "-sI" },
            { kind: "plain", value: " https://example.com" },
          ],
        },
      ],
      rawSnippet: "curl -sI https://example.com",
      notes: ["Verify Content-Security-Policy header."],
      tags: ["headers", "csp"],
    },
  ];

  it("returns all entries when query is empty or whitespace", () => {
    expect(filterKnowledgeEntries(sampleEntries, "")).toHaveLength(2);
    expect(filterKnowledgeEntries(sampleEntries, "   ")).toHaveLength(2);
  });

  it("matches case-insensitively across leadIn, rawSnippet, notes, example, and tags", () => {
    expect(filterKnowledgeEntries(sampleEntries, "COMBINE")).toHaveLength(1);
    expect(filterKnowledgeEntries(sampleEntries, "list1 + list2")).toHaveLength(1);
    expect(filterKnowledgeEntries(sampleEntries, "concatenate")).toHaveLength(1);
    expect(filterKnowledgeEntries(sampleEntries, "[1, 2, 3]")).toHaveLength(1);
    expect(filterKnowledgeEntries(sampleEntries, "CSP")).toHaveLength(1);
  });

  it("returns an empty array when nothing matches", () => {
    expect(filterKnowledgeEntries(sampleEntries, "zzzz-nonexistent")).toEqual([]);
  });
});

describe("KnowledgeExplorer UI interactions (AC-6, AC-7, AC-8)", () => {
  it("renders all 4 topic tabs, switches topics and sub-topics via ARIA tabs", async () => {
    const user = userEvent.setup();
    render(<KnowledgeExplorer topics={knowledgeTopics} />);

    const topicTablist = screen.getByRole("tablist", {
      name: /knowledge base topics/i,
    });
    const topicTabs = within(topicTablist).getAllByRole("tab");
    expect(topicTabs).toHaveLength(4);
    expect(topicTabs[0]).toHaveAttribute("aria-selected", "true");

    // Switch to SQL topic -> 3 dialects with SQLite selected by default and 2 nested tracks
    await user.click(within(topicTablist).getByRole("tab", { name: "SQL" }));
    expect(
      within(topicTablist).getByRole("tab", { name: "SQL" })
    ).toHaveAttribute("aria-selected", "true");

    const subTablist = screen.getByRole("tablist", { name: /sub-topics/i });
    expect(
      within(subTablist)
        .getAllByRole("tab")
        .map((tab) => tab.textContent)
    ).toEqual(["SQLite", "Postgres SQL", "MySQL"]);
    expect(
      within(subTablist).getByRole("tab", { name: "SQLite" })
    ).toHaveAttribute("aria-selected", "true");

    // Level 3 tracks render for SQLite (Fundamentals & Beyond the Basics)
    const trackTablist = screen.getByRole("tablist", {
      name: /sqlite tracks/i,
    });
    const beyondTab = within(trackTablist).getByRole("tab", {
      name: "Beyond the Basics",
    });
    await user.click(beyondTab);
    expect(beyondTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toBeInTheDocument();

    // Empty-ready Postgres SQL and MySQL dialects hide tracks and show EmptyState
    const postgresTab = within(subTablist).getByRole("tab", {
      name: "Postgres SQL",
    });
    await user.click(postgresTab);
    expect(postgresTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.queryByRole("tablist", { name: /tracks/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /ready for future notes/i })
    ).toBeInTheDocument();

    const mysqlTab = within(subTablist).getByRole("tab", { name: "MySQL" });
    await user.click(mysqlTab);
    expect(mysqlTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("heading", { name: /ready for future notes/i })
    ).toBeInTheDocument();
  });

  it("filters entries live via Search Information, hides non-matches, and restores on Clear search (AC-7)", async () => {
    const user = userEvent.setup();
    const pythonTopic = knowledgeTopics.find((t) => t.id === "python")!;
    const twoInSameSubTopic: KnowledgeTopic = {
      ...pythonTopic,
      entries: pythonTopic.entries.map((entry) => ({
        ...entry,
        subTopicId: pythonTopic.subTopics[0]!.id,
      })),
    };

    render(
      <KnowledgeExplorer
        topics={[twoInSameSubTopic, ...knowledgeTopics.slice(1)]}
      />
    );

    const firstLeadIn = twoInSameSubTopic.entries[0]!.leadIn;
    const secondLeadIn = twoInSameSubTopic.entries[1]!.leadIn;

    expect(screen.getByText(firstLeadIn)).toBeInTheDocument();
    expect(screen.getByText(secondLeadIn)).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/search information/i);
    await user.type(searchInput, "list1");

    expect(screen.getByText(firstLeadIn)).toBeInTheDocument();
    expect(screen.queryByText(secondLeadIn)).not.toBeInTheDocument();

    // Non-matching query displays empty state with 1-click Clear search
    await user.clear(searchInput);
    await user.type(searchInput, "zzzz-no-match");

    expect(screen.queryByText(firstLeadIn)).not.toBeInTheDocument();
    expect(
      screen.getByText(/no reference notes matched your search/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /clear search/i }));

    expect(searchInput).toHaveValue("");
    expect(screen.getByText(firstLeadIn)).toBeInTheDocument();
    expect(screen.getByText(secondLeadIn)).toBeInTheDocument();
  });

  it("renders dividers, tokenized code spans, inline pills, Example block, and Copy -> Copied feedback (AC-8)", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    const { container } = render(<KnowledgeExplorer topics={knowledgeTopics} />);

    // Crisp horizontal divider present
    expect(screen.getAllByRole("separator").length).toBeGreaterThanOrEqual(1);

    // Tokenized inline pill spans rendered safely without raw HTML injection
    expect(container.querySelectorAll(".tok-pill").length).toBeGreaterThanOrEqual(1);

    // Example block present
    expect(screen.getByText("Example:")).toBeInTheDocument();

    // Every CodeBlock (primary + Example) has its own 1-click Copy button
    const copyButtons = screen.getAllByRole("button", {
      name: /copy snippet to clipboard/i,
    });
    expect(copyButtons.length).toBeGreaterThanOrEqual(2);

    await user.click(copyButtons[0]!);
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Copied")).toBeInTheDocument();

    // Clicking the Example block's Copy button copies the example snippet independently
    await user.click(copyButtons[1]!);
    expect(writeText).toHaveBeenCalledTimes(2);
  });

  it("displays an empty sub-topic state when a sub-topic has zero published entries", async () => {
    const user = userEvent.setup();
    const pythonTopic = knowledgeTopics.find((t) => t.id === "python")!;
    const topicWithEmptySub: KnowledgeTopic = KnowledgeTopicSchema.parse({
      ...pythonTopic,
      subTopics: [
        ...pythonTopic.subTopics,
        { id: "future-notes", label: "Future Notes" },
      ],
    });

    render(<KnowledgeExplorer topics={[topicWithEmptySub]} />);

    const subTablist = screen.getByRole("tablist", { name: /sub-topics/i });
    await user.click(
      within(subTablist).getByRole("tab", { name: "Future Notes" })
    );

    expect(
      screen.getByRole("heading", { name: /ready for future notes/i })
    ).toBeInTheDocument();
  });
});

describe("KnowledgeExplorer 3-level tracks & rich multi-block entries (S2)", () => {
  const richSqlFixtureTopic: KnowledgeTopic = KnowledgeTopicSchema.parse({
    id: "sql",
    label: "SQL",
    summary: "Dialect-organized SQL reference fixture.",
    subTopics: [
      {
        id: "sqlite",
        label: "SQLite",
        tracks: [
          { id: "fundamentals", label: "Fundamentals" },
          { id: "beyond-the-basics", label: "Beyond the Basics" },
        ],
      },
      {
        id: "postgres-sql",
        label: "Postgres SQL",
      },
      {
        id: "mysql",
        label: "MySQL",
      },
    ],
    entries: [
      {
        id: "sqlite-f-ranking",
        subTopicId: "sqlite",
        trackId: "fundamentals",
        leadIn: "Compare `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()`.",
        language: "sql",
        blocks: [
          {
            type: "paragraph",
            text: "Use **ranking window functions** with `OVER (ORDER BY score DESC)` to order rows.",
          },
          {
            type: "subheading",
            text: "Output comparison",
          },
          {
            type: "list",
            items: [
              "`ROW_NUMBER()` assigns **unique** sequential integers.",
              "Escapes untrusted markup literally: <img src=x onerror=alert(1)>",
            ],
          },
          {
            type: "table",
            caption: "Ranking output table",
            headers: ["score", "row_num", "rank_val"],
            rows: [
              ["100", "1", "1"],
              ["100", "2", "1"],
              ["90", "3", "3"],
            ],
          },
          {
            type: "code",
            label: "Query",
            rawSnippet: "SELECT ROW_NUMBER() OVER (ORDER BY score DESC) FROM scores;",
          },
          {
            type: "code",
            label: "Tie-handling variant",
            rawSnippet: "SELECT DENSE_RANK() OVER (ORDER BY score DESC) FROM scores;",
          },
        ],
        tags: ["window", "ranking"],
      },
      {
        id: "sqlite-b-recursive",
        subTopicId: "sqlite",
        trackId: "beyond-the-basics",
        leadIn: "Generate a sequence with `WITH RECURSIVE`.",
        language: "sql",
        blocks: [
          {
            type: "paragraph",
            text: "Recursive CTEs walk hierarchies or build **numeric series**.",
          },
          {
            type: "code",
            rawSnippet:
              "WITH RECURSIVE seq(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < 5) SELECT n FROM seq;",
          },
        ],
        tags: ["cte", "recursive"],
      },
    ],
  });

  it("renders Level 3 track tabs only for tracked sub-topics, supports keyboard nav, and resets cleanly on dialect switch", async () => {
    const user = userEvent.setup();
    render(<KnowledgeExplorer topics={[richSqlFixtureTopic]} />);

    // Level 2 dialects render in order
    const subTablist = screen.getByRole("tablist", { name: /sub-topics/i });
    const dialectTabs = within(subTablist).getAllByRole("tab");
    expect(dialectTabs.map((tab) => tab.textContent)).toEqual([
      "SQLite",
      "Postgres SQL",
      "MySQL",
    ]);

    // Level 3 tracks render for SQLite
    const trackTablist = screen.getByRole("tablist", {
      name: /sqlite tracks/i,
    });
    const fundamentalsTab = within(trackTablist).getByRole("tab", {
      name: "Fundamentals",
    });
    const beyondTab = within(trackTablist).getByRole("tab", {
      name: "Beyond the Basics",
    });
    expect(fundamentalsTab).toHaveAttribute("aria-selected", "true");
    expect(beyondTab).toHaveAttribute("aria-selected", "false");
    expect(screen.getByRole("tabpanel")).toHaveAttribute(
      "aria-labelledby",
      "kb-track-fundamentals"
    );

    // Keyboard ArrowRight switches track to Beyond the Basics
    fundamentalsTab.focus();
    await user.keyboard("{ArrowRight}");
    expect(beyondTab).toHaveAttribute("aria-selected", "true");
    expect(beyondTab).toHaveFocus();
    expect(screen.getByText(/WITH RECURSIVE/i)).toBeInTheDocument();
    expect(screen.getByRole("tabpanel")).toHaveAttribute(
      "aria-labelledby",
      "kb-track-beyond-the-basics"
    );

    // Switching to empty-ready Postgres SQL hides Level 3 track bar and shows EmptyState
    await user.click(
      within(subTablist).getByRole("tab", { name: "Postgres SQL" })
    );
    expect(
      screen.queryByRole("tablist", { name: /tracks/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /ready for future notes/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("tabpanel")).toHaveAttribute(
      "aria-labelledby",
      "kb-subtopic-postgres-sql"
    );

    // Switching back to SQLite resets track to Fundamentals
    await user.click(within(subTablist).getByRole("tab", { name: "SQLite" }));
    const resetTrackTablist = screen.getByRole("tablist", {
      name: /sqlite tracks/i,
    });
    expect(
      within(resetTrackTablist).getByRole("tab", { name: "Fundamentals" })
    ).toHaveAttribute("aria-selected", "true");
  });

  it("renders rich blocks in order with inline code/bold, accessible overflow tables, literal XSS escaping, and independent Copy buttons", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    const { container } = render(
      <KnowledgeExplorer topics={[richSqlFixtureTopic]} />
    );

    // Lead-in renders inline code pills cleanly
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent(
      "Compare ROW_NUMBER(), RANK(), and DENSE_RANK()."
    );
    expect(within(heading).getByText("ROW_NUMBER()").tagName).toBe("CODE");

    // Bold and inline code in paragraph & list
    expect(screen.getByText("ranking window functions").tagName).toBe("STRONG");
    expect(screen.getByText("OVER (ORDER BY score DESC)").tagName).toBe("CODE");

    // Subheading renders as h3
    expect(
      screen.getByRole("heading", { level: 3, name: "Output comparison" })
    ).toBeInTheDocument();

    // XSS payload rendered literally with zero injected <img> elements
    expect(
      screen.getByText(/<img src=x onerror=alert\(1\)>/i)
    ).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();

    // Accessible horizontally scrollable table with <th scope="col">
    const tableRegion = screen.getByRole("region", {
      name: "Ranking output table",
    });
    expect(tableRegion).toHaveClass("overflow-x-auto");
    const columnHeaders = within(tableRegion).getAllByRole("columnheader");
    expect(columnHeaders).toHaveLength(3);
    for (const header of columnHeaders) {
      expect(header).toHaveAttribute("scope", "col");
    }

    // Both code blocks have independent Copy buttons copying their exact rawSnippet
    const copyButtons = screen.getAllByRole("button", {
      name: /copy snippet to clipboard/i,
    });
    expect(copyButtons).toHaveLength(2);

    await user.click(copyButtons[1]!);
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith(
      "SELECT DENSE_RANK() OVER (ORDER BY score DESC) FROM scores;"
    );
    expect(screen.getAllByText("Copied")).toHaveLength(1);
    expect(screen.getAllByText("Copy")).toHaveLength(1);
  });

  it("filters live across rich block content (paragraph, subheading, list, table, secondary code) and supports zero-UI-edit extensibility on Postgres SQL", async () => {
    const user = userEvent.setup();
    const extendedTopic: KnowledgeTopic = KnowledgeTopicSchema.parse({
      ...richSqlFixtureTopic,
      subTopics: richSqlFixtureTopic.subTopics.map((sub) =>
        sub.id === "postgres-sql"
          ? {
              ...sub,
              tracks: [{ id: "basics", label: "Basics" }],
            }
          : sub
      ),
      entries: [
        ...richSqlFixtureTopic.entries,
        {
          id: "pg-jsonb-ops",
          subTopicId: "postgres-sql",
          trackId: "basics",
          leadIn: "Query JSONB fields with `->>`.",
          language: "sql",
          blocks: [
            {
              type: "code",
              rawSnippet: "SELECT payload->>'status' FROM events;",
            },
          ],
          tags: ["jsonb"],
        },
        {
          id: "mysql-direct-entry",
          subTopicId: "mysql",
          leadIn: "Limit MySQL rows with `LIMIT`.",
          language: "sql",
          blocks: [
            {
              type: "code",
              rawSnippet: "SELECT id FROM orders LIMIT 10;",
            },
          ],
          tags: ["limit"],
        },
      ],
    });

    render(<KnowledgeExplorer topics={[extendedTopic]} />);

    // Search matching text inside table caption / cell / secondary code block
    const searchInput = screen.getByLabelText(/search information/i);
    await user.type(searchInput, "DENSE_RANK");
    expect(screen.getByText(/Output comparison/i)).toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, "rank_val");
    expect(screen.getByText(/Output comparison/i)).toBeInTheDocument();

    await user.clear(searchInput);

    // Zero-UI-edit extensibility: Postgres SQL now renders its nested track automatically
    const subTablist = screen.getByRole("tablist", { name: /sub-topics/i });
    await user.click(
      within(subTablist).getByRole("tab", { name: "Postgres SQL" })
    );
    expect(
      screen.getByRole("tablist", { name: /postgres sql tracks/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Query JSONB fields/i)).toBeInTheDocument();

    // Zero-UI-edit extensibility: MySQL renders direct entries without a track bar
    await user.click(within(subTablist).getByRole("tab", { name: "MySQL" }));
    expect(
      screen.queryByRole("tablist", { name: /tracks/i })
    ).not.toBeInTheDocument();
    expect(screen.getByText(/Limit MySQL rows/i)).toBeInTheDocument();
  });
});
