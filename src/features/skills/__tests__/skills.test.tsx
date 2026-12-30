import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  findBlockedTokenViolations,
  findDisallowedGithubUrls,
} from "@/__tests__/privacy-guard-helpers";
import { SkillsPortfolioSchema } from "@/contracts/skills";
import { siteConfig } from "@/lib/site-config";
import {
  skillsAiRoles,
  skillsPortfolio,
  STACK_FILTER_CATEGORIES,
} from "@/data/skills";
import { filterStacks } from "../lib/filter-stacks";
import { SkillsPortfolioView } from "../components/skills-portfolio-view";

describe("Skills Portfolio data contract & privacy boundaries", () => {
  it("validates skillsPortfolio against SkillsPortfolioSchema with exact v2.2.0 totals", () => {
    const parsed = SkillsPortfolioSchema.parse(skillsPortfolio);

    expect(parsed.version).toBe("v2.2.0");
    expect(parsed.totals.packs).toBe(4);
    expect(parsed.totals.playbooks).toBe(34);
    expect(parsed.totals.techStacks).toBe(10);
    expect(parsed.totals.aiRoles).toBe(7);
    expect(parsed.totals.optionalRolesNote).toContain("Skill Curator");
    expect(parsed.totals.aiToolsCount).toBe(6);
    expect(parsed.aiTools).toEqual([
      "Claude Code",
      "Cursor",
      "Codex CLI",
      "Antigravity",
      "Windsurf",
      "VS Code Copilot",
    ]);
    expect(parsed.packs).toHaveLength(4);
    expect(parsed.productionStacks).toHaveLength(10);
    expect(parsed.plates).toHaveLength(2);
  });

  it("uses canonical live Agensi pack URLs and never references private repositories", () => {
    const urls = skillsPortfolio.packs.map((pack) => pack.agensiUrl);
    expect(urls).toEqual([
      siteConfig.agensiPackUrls.specStarter,
      siteConfig.agensiPackUrls.uiStudio,
      siteConfig.agensiPackUrls.fullTeamBuilder,
      siteConfig.agensiPackUrls.productionStacks,
    ]);

    const serialized = JSON.stringify({ skillsPortfolio, skillsAiRoles }).toLowerCase();
    expect(findBlockedTokenViolations(serialized)).toEqual([]);
    expect(findDisallowedGithubUrls(serialized)).toEqual([]);
  });

  it("includes Plates 01 and 02 with exact local asset paths and dimensions", () => {
    expect(skillsPortfolio.plates[0]).toMatchObject({
      id: "overview",
      plateNumber: "01",
      src: "/assets/generated/agensi-plate-overview.png",
      width: 2400,
      height: 1680,
    });
    expect(skillsPortfolio.plates[1]).toMatchObject({
      id: "ecosystem",
      plateNumber: "02",
      src: "/assets/generated/agensi-plate-ecosystem.png",
      width: 2400,
      height: 1920,
    });
  });
});

describe("filterStacks pure helper", () => {
  it("returns all 10 stacks for All category and empty query", () => {
    expect(
      filterStacks(skillsPortfolio.productionStacks, "All", "")
    ).toHaveLength(10);
  });

  it("filters accurately by each StackCategory", () => {
    expect(
      filterStacks(skillsPortfolio.productionStacks, "Frontend & Web", "")
    ).toHaveLength(2);
    expect(
      filterStacks(skillsPortfolio.productionStacks, "Backend & APIs", "")
    ).toHaveLength(4);
    expect(
      filterStacks(skillsPortfolio.productionStacks, "Databases", "")
    ).toHaveLength(2);
    expect(
      filterStacks(skillsPortfolio.productionStacks, "DevOps & Cloud", "")
    ).toHaveLength(1);
    expect(
      filterStacks(skillsPortfolio.productionStacks, "AI & Guardrails", "")
    ).toHaveLength(1);
  });

  it("matches case-insensitive keywords across name, summary, capabilities, and tags", () => {
    const postgresMatches = filterStacks(
      skillsPortfolio.productionStacks,
      "All",
      "POSTGRES"
    );
    expect(postgresMatches.map((s) => s.name)).toContain(
      "PostgreSQL & Row-Level Security (RLS)"
    );

    const fastapiMatches = filterStacks(
      skillsPortfolio.productionStacks,
      "All",
      "fastapi"
    );
    expect(fastapiMatches).toHaveLength(1);
    expect(fastapiMatches[0]?.name).toBe("Python & FastAPI");

    const mcpMatches = filterStacks(
      skillsPortfolio.productionStacks,
      "All",
      "mcp"
    );
    expect(mcpMatches).toHaveLength(1);
    expect(mcpMatches[0]?.name).toBe("AI Engineering, RAG & MCP Guardrails");
  });

  it("combines category and keyword filters and returns empty array on no match", () => {
    expect(
      filterStacks(skillsPortfolio.productionStacks, "Databases", "fastapi")
    ).toEqual([]);
    expect(
      filterStacks(skillsPortfolio.productionStacks, "All", "zzzz-nonexistent")
    ).toEqual([]);
  });
});

describe("SkillsPortfolioView component (AC-3, AC-4, AC-2)", () => {
  it("renders summary counters, all 6 AI tools, 4 live Agensi packs, and canonical outbound links", () => {
    render(
      <SkillsPortfolioView
        portfolio={skillsPortfolio}
        roles={skillsAiRoles}
      />
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Skills Portfolio" })
    ).toBeInTheDocument();

    // Summary counters
    const summaryBar = screen.getByLabelText("Portfolio summary totals");
    expect(within(summaryBar).getByText("Ready Packs")).toBeInTheDocument();
    expect(within(summaryBar).getByText("34")).toBeInTheDocument();
    expect(within(summaryBar).getByText("Playbooks")).toBeInTheDocument();
    expect(within(summaryBar).getByText("10")).toBeInTheDocument();
    expect(within(summaryBar).getByText("Tech Stacks")).toBeInTheDocument();
    expect(within(summaryBar).getByText("AI Roles")).toBeInTheDocument();
    expect(within(summaryBar).getByText("AI Tools")).toBeInTheDocument();

    // All 6 AI tools
    for (const tool of skillsPortfolio.aiTools) {
      expect(screen.getByText(tool)).toBeInTheDocument();
    }

    // All 4 live Agensi packs with pricing, file counts, and live links
    const packTitles = [
      "App Idea to Build Spec: Scope, Acceptance Tests & Tech Plan",
      "UI & App Designer Pro: Design Systems, Mockups & Visual QA",
      "Full-Team AI Software Builder: Specs, UI, Code & QA Gates",
      "Production Stack Playbooks: TS, Python, Go, SQL, DevOps & AI",
    ];
    for (const title of packTitles) {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
    }

    expect(screen.getByText("Free")).toBeInTheDocument();
    expect(screen.getByText("$9.99 one-time")).toBeInTheDocument();
    expect(screen.getAllByText("$5 one-time")).toHaveLength(2);
    expect(screen.getByText("7 files")).toBeInTheDocument();
    expect(screen.getByText("18 files")).toBeInTheDocument();
    expect(screen.getByText("68 files")).toBeInTheDocument();
    expect(screen.getByText("42 files")).toBeInTheDocument();

    const packCtas = screen.getAllByRole("link", { name: /View on Agensi/i });
    expect(packCtas).toHaveLength(4);
    for (const cta of packCtas) {
      expect(cta).toHaveAttribute("target", "_blank");
      expect(cta).toHaveAttribute("rel", "noopener noreferrer");
      expect(cta.getAttribute("href")).toMatch(/^https:\/\/agensi\.io\/skills\//);
    }

    const creatorLink = screen.getByRole("link", { name: /Agensi Creator Hub/i });
    expect(creatorLink).toHaveAttribute("href", siteConfig.agensiUrl);
    expect(creatorLink).toHaveAttribute("rel", "noopener noreferrer");

    const githubLink = screen.getByRole("link", { name: /GitHub Profile/i });
    expect(githubLink).toHaveAttribute("href", siteConfig.githubUrl);
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("filters the 10 production tech stacks by category and keyword, then resets cleanly from empty state", async () => {
    const user = userEvent.setup();
    render(
      <SkillsPortfolioView
        portfolio={skillsPortfolio}
        roles={skillsAiRoles}
      />
    );

    expect(
      screen.getByText("Showing 10 of 10 production stacks")
    ).toBeInTheDocument();

    // Verify all filter category buttons exist
    const filterGroup = screen.getByRole("group", {
      name: "Filter stacks by category",
    });
    for (const category of STACK_FILTER_CATEGORIES) {
      expect(
        within(filterGroup).getByRole("button", { name: category })
      ).toBeInTheDocument();
    }

    // Category filter: Databases -> 2 stacks
    const databasesChip = within(filterGroup).getByRole("button", {
      name: "Databases",
    });
    await user.click(databasesChip);
    expect(databasesChip).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByText("Showing 2 of 10 production stacks")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "PostgreSQL & Row-Level Security (RLS)",
      })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Python & FastAPI" })
    ).not.toBeInTheDocument();

    // Switch back to All and search "fastapi"
    await user.click(within(filterGroup).getByRole("button", { name: "All" }));
    const searchInput = screen.getByLabelText("Search production tech stacks");
    await user.type(searchInput, "fastapi");
    expect(
      screen.getByText("Showing 1 of 10 production stacks")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Python & FastAPI" })
    ).toBeInTheDocument();

    // Non-matching query -> empty state + 1-click reset
    await user.clear(searchInput);
    await user.type(searchInput, "zzzz-nonexistent");
    expect(
      screen.getByText("Showing 0 of 10 production stacks")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "No tech stacks match that filter" })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset filters" }));
    expect(
      screen.getByText("Showing 10 of 10 production stacks")
    ).toBeInTheDocument();
    expect(searchInput).toHaveValue("");
  });

  it("embeds Plates 01 and 02 and opens/closes the accessible full-resolution Lightbox", async () => {
    const user = userEvent.setup();
    render(
      <SkillsPortfolioView
        portfolio={skillsPortfolio}
        roles={skillsAiRoles}
      />
    );

    const plate01Trigger = screen.getByRole("button", {
      name: /Inspect Plate 01: Executive Overview/i,
    });
    const plate02Trigger = screen.getByRole("button", {
      name: /Inspect Plate 02: Ecosystem Map/i,
    });

    expect(plate01Trigger).toBeInTheDocument();
    expect(plate02Trigger).toBeInTheDocument();

    await user.click(plate01Trigger);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(
      within(dialog).getByRole("heading", {
        name: /Executive Overview: 4 Steps, 4 Packs & 3 Pillars/i,
      })
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(plate01Trigger).toHaveFocus();
  });
});
