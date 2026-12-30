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

describe("Knowledge Base data modules (AC-6, AC-9)", () => {
  it("exports exactly 4 validated topics with 1-2 seed entries each (8 total)", () => {
    expect(knowledgeTopics).toHaveLength(4);
    expect(knowledgeTopics.map((topic) => topic.label)).toEqual([
      "Python",
      "Terminal",
      "SQL",
      "IT Security",
    ]);

    let totalEntries = 0;
    for (const topic of knowledgeTopics) {
      const parsed = KnowledgeTopicSchema.parse(topic);
      expect(parsed.subTopics.length).toBeGreaterThanOrEqual(2);
      expect(parsed.entries.length).toBeGreaterThanOrEqual(1);
      expect(parsed.entries.length).toBeLessThanOrEqual(2);
      totalEntries += parsed.entries.length;
    }

    expect(totalEntries).toBe(8);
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

    // Switch to SQL topic
    await user.click(within(topicTablist).getByRole("tab", { name: "SQL" }));
    expect(
      within(topicTablist).getByRole("tab", { name: "SQL" })
    ).toHaveAttribute("aria-selected", "true");

    // Sub-topic tabs update to SQL sub-topics
    const subTablist = screen.getByRole("tablist", { name: /sub-topics/i });
    const windowTab = within(subTablist).getByRole("tab", {
      name: /window functions/i,
    });
    await user.click(windowTab);
    expect(windowTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toBeInTheDocument();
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

    // 1-click Copy button copies rawSnippet and shows Copied state
    const copyButton = screen.getByRole("button", {
      name: /copy snippet to clipboard/i,
    });
    await user.click(copyButton);

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Copied")).toBeInTheDocument();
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
