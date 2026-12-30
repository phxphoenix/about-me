import { describe, expect, it } from "vitest";
import {
  AgensiPackSchema,
  KnowledgeTopicSchema,
  NavItemSchema,
  OutboundLinkSchema,
  ProductionStackSchema,
  ProfileDataSchema,
  SdlcShowcaseSchema,
  SkillsPortfolioSchema,
  VisualPlateSchema,
} from "@/contracts";

describe("shared Zod contracts", () => {
  it("accepts valid NavItem 'Home' and rejects 'Hero Hub'", () => {
    expect(NavItemSchema.safeParse({ href: "/", label: "Home" }).success).toBe(
      true
    );
    expect(
      NavItemSchema.safeParse({ href: "/", label: "Hero Hub" }).success
    ).toBe(false);
  });

  it("enforces https:// on OutboundLinkSchema", () => {
    expect(
      OutboundLinkSchema.safeParse({
        id: "github-profile",
        label: "GitHub",
        href: "https://github.com/phxphoenix",
      }).success
    ).toBe(true);

    expect(
      OutboundLinkSchema.safeParse({
        id: "github-profile",
        label: "GitHub",
        href: "http://github.com/phxphoenix",
      }).success
    ).toBe(false);

    expect(
      OutboundLinkSchema.safeParse({
        id: "github-profile",
        label: "Email",
        href: "mailto:nobody@example.com",
      }).success
    ).toBe(false);
  });

  it("validates AgensiPackSchema live URLs and v2.2.0 version", () => {
    const validPack = {
      id: "spec-starter",
      title: "App Idea to Build Spec",
      priceLabel: "Free",
      priceUsd: 0,
      pricingModel: "free",
      version: "v2.2.0",
      fileCount: 7,
      funnelRole: "Start Here / Free Lead Magnet",
      category: "Product Management",
      secondaryCategory: "Technical Documentation",
      agensiUrl:
        "https://agensi.io/skills/app-idea-to-build-spec-scope-acceptance-tests-tech-plan",
      summary: "Turn a rough app idea into a clear build plan.",
      highlights: ["Clear scope boundaries."],
      audience: "Product owners and indie builders.",
      tags: ["specs", "planning"],
    };

    expect(AgensiPackSchema.safeParse(validPack).success).toBe(true);
    expect(
      AgensiPackSchema.safeParse({
        ...validPack,
        agensiUrl: "https://example.com/not-agensi",
      }).success
    ).toBe(false);
    expect(
      AgensiPackSchema.safeParse({
        ...validPack,
        version: "v1.0.0",
      }).success
    ).toBe(false);
  });

  it("validates ProductionStackSchema and VisualPlateSchema local paths", () => {
    expect(
      ProductionStackSchema.safeParse({
        id: "postgres-rls",
        name: "PostgreSQL & Row-Level Security (RLS)",
        category: "Databases",
        shortSummary: "Multi-tenant RLS and zero-downtime migrations.",
        capabilities: ["RLS policies"],
        tags: ["postgres", "sql"],
      }).success
    ).toBe(true);

    expect(
      VisualPlateSchema.safeParse({
        id: "overview",
        plateNumber: "01",
        title: "Executive Overview",
        caption: "4 steps, 4 packs, and 3 pillars.",
        src: "/assets/generated/agensi-plate-overview.png",
        width: 2400,
        height: 1680,
        alt: "Executive Overview plate",
      }).success
    ).toBe(true);

    expect(
      VisualPlateSchema.safeParse({
        id: "overview",
        plateNumber: "01",
        title: "Executive Overview",
        caption: "External hotlink must fail",
        src: "https://cdn.example.com/plate.png",
        width: 2400,
        height: 1680,
        alt: "External plate",
      }).success
    ).toBe(false);
  });

  it("rejects unknown subTopicId and duplicate entry ids in KnowledgeTopicSchema", () => {
    const baseTopic = {
      id: "python",
      label: "Python",
      summary: "Python notes.",
      subTopics: [{ id: "fundamentals", label: "Fundamentals" }],
      entries: [
        {
          id: "safe-get",
          subTopicId: "fundamentals",
          leadIn: "Read a dictionary key safely",
          language: "python",
          lines: [{ tokens: [{ kind: "plain", value: "data.get('key')" }] }],
          rawSnippet: "data.get('key')",
          tags: ["dict"],
        },
      ],
    };

    expect(KnowledgeTopicSchema.safeParse(baseTopic).success).toBe(true);

    expect(
      KnowledgeTopicSchema.safeParse({
        ...baseTopic,
        entries: [
          { ...baseTopic.entries[0], subTopicId: "missing-subtopic" },
        ],
      }).success
    ).toBe(false);

    expect(
      KnowledgeTopicSchema.safeParse({
        ...baseTopic,
        entries: [baseTopic.entries[0], baseTopic.entries[0]],
      }).success
    ).toBe(false);
  });

  it("exposes ProfileDataSchema, SkillsPortfolioSchema, and SdlcShowcaseSchema", () => {
    expect(ProfileDataSchema.safeParse({}).success).toBe(false);
    expect(SkillsPortfolioSchema.safeParse({}).success).toBe(false);
    expect(SdlcShowcaseSchema.safeParse({}).success).toBe(false);
  });
});
