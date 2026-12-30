import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  findBlockedTokenViolations,
  findDisallowedGithubUrls,
} from "@/__tests__/privacy-guard-helpers";
import { ProfileDataSchema } from "@/contracts/profile";
import { profileData } from "@/data/profile";
import { HomeView } from "@/features/home/components/home-view";
import { siteConfig } from "@/lib/site-config";

const VERBATIM_OPENING_INTRO =
  "Hi, I'm Michał (@phxphoenix). Product Owner with 15+ years at a Big Four audit company, combining enterprise product leadership with AI-assisted workflows, reusable agent skills, and practical work with data, SQL, and Python.";

const VERBATIM_ABOUT_PARAGRAPHS = [
  "I spent over 15 years growing inside a Big Four audit company — starting in financial statement verification before stepping into team leadership. While leading a team, I began combining management work with writing requirements, driving practical improvements for our business applications, and testing new changes. From there, I moved into a full-time Product Owner role. That path gave me a grounded view of how finance, compliance, and day-to-day operations actually work, which still shapes how I build software today.",
  "Currently, I own an internal portfolio of enterprise web applications used by around 2,000 people. The products cover time allocation and billing, operational competencies and quality certification, compliance restrictions (Chinese Wall), and employee onboarding. As a certified PSPO and PSM, I work closely with Scrum development teams to turn complex business rules into clear, maintainable releases.",
  "Alongside my day job, I focus on AI-enhanced Product Ownership and structured software delivery. Under @phxphoenix on GitHub and Agensi, I build reusable AI skills and a full SDLC workflow designed to keep quality and security built into every step. I also like staying close to the technical side — using SQL and Python to inspect data and application logs, and steadily diving deeper into IT security.",
  "This site brings those threads together: a look at my work, my skill portfolio, the SDLC process behind this very website, and a growing reference base of practical notes I share as a bonus.",
] as const;

describe("S2: Home Profile & Brand Hub", () => {
  it("validates profileData against ProfileDataSchema with pageTitle strictly set to Home", () => {
    const parsed = ProfileDataSchema.parse(profileData);
    expect(parsed.pageTitle).toBe("Home");
    expect(parsed.aboutParagraphs).toHaveLength(4);
    expect(parsed.atAGlance).toHaveLength(4);
    expect(parsed.portfolioPillars).toHaveLength(4);
    expect(parsed.quickLinks).toHaveLength(3);
  });

  it("renders verbatim Opening Intro, all 4 About Me paragraphs, and all 4 At a Glance highlights (AC-1)", () => {
    render(<HomeView data={profileData} />);

    expect(screen.getByText(VERBATIM_OPENING_INTRO)).toBeInTheDocument();

    for (const paragraph of VERBATIM_ABOUT_PARAGRAPHS) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }

    expect(
      screen.getByText("15+ years in a Big Four audit company")
    ).toBeInTheDocument();
    expect(
      screen.getByText("~2,000 users across the enterprise app portfolio")
    ).toBeInTheDocument();
    expect(
      screen.getByText("PSPO & PSM certified Product Owner")
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "4 Agensi packs · 34 playbooks — @phxphoenix AI Software Team portfolio"
      )
    ).toBeInTheDocument();
  });

  it("renders the panoramic malachite banner with explicit dimensions and local static path", () => {
    render(<HomeView data={profileData} />);

    const banner = screen.getByAltText(
      /Close-up cross-section of banded natural malachite and green agate mineral strata/i
    );
    expect(banner).toHaveAttribute(
      "src",
      "/assets/generated/malachite-agate-banner.jpg"
    );
    expect(banner).toHaveAttribute("width", "1344");
    expect(banner).toHaveAttribute("height", "756");
  });

  it("renders all 4 Enterprise Portfolio Pillars, PSPO/PSM certifications, and AI-enhanced PO workflow", () => {
    render(<HomeView data={profileData} />);

    expect(
      screen.getByRole("heading", { name: "Time Allocation & Billing" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Operational Competencies & Quality Certification",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Compliance Restrictions (Chinese Wall)",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Employee Onboarding & Verification",
      })
    ).toBeInTheDocument();

    expect(screen.getByText("PSPO")).toBeInTheDocument();
    expect(screen.getByText("PSM")).toBeInTheDocument();
    expect(
      screen.getByText("Professional Scrum Product Owner")
    ).toBeInTheDocument();
    expect(screen.getByText("Professional Scrum Master")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "AI-Enhanced Product Ownership" })
    ).toBeInTheDocument();
  });

  it("renders destination preview cards for /skills, /sdlc, and /knowledge and canonical outbound links", () => {
    render(<HomeView data={profileData} />);

    const skillsLinks = screen.getAllByRole("link", { name: /Skills Portfolio/i });
    expect(skillsLinks.some((el) => el.getAttribute("href") === "/skills")).toBe(
      true
    );

    const sdlcLinks = screen.getAllByRole("link", {
      name: /SDLC Engine|How This Site Was Built/i,
    });
    expect(sdlcLinks.some((el) => el.getAttribute("href") === "/sdlc")).toBe(true);

    const knowledgeLink = screen.getByRole("link", { name: /Knowledge Base/i });
    expect(knowledgeLink).toHaveAttribute("href", "/knowledge");

    const profilesRail = screen.getByLabelText(
      "Certifications and public profiles"
    );

    const githubLink = within(profilesRail).getByRole("link", {
      name: /GitHub/i,
    });
    expect(githubLink).toHaveAttribute("href", siteConfig.githubUrl);
    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");

    const agensiLink = within(profilesRail).getByRole("link", {
      name: /Agensi/i,
    });
    expect(agensiLink).toHaveAttribute("href", siteConfig.agensiUrl);
    expect(agensiLink).toHaveAttribute("target", "_blank");
    expect(agensiLink).toHaveAttribute("rel", "noopener noreferrer");

    const linkedinLink = within(profilesRail).getByRole("link", {
      name: /LinkedIn/i,
    });
    expect(linkedinLink).toHaveAttribute("href", siteConfig.linkedinUrl);
    expect(linkedinLink).toHaveAttribute("target", "_blank");
    expect(linkedinLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("contains zero forbidden labels, private repo links, or PII patterns (AC-2)", () => {
    const { container } = render(<HomeView data={profileData} />);
    const fullText = container.textContent ?? "";
    const fullHtml = container.innerHTML;

    expect(fullText).not.toMatch(/Hero Hub/i);
    expect(findBlockedTokenViolations(fullHtml)).toEqual([]);
    expect(findDisallowedGithubUrls(fullHtml)).toEqual([]);
    expect(fullHtml).not.toMatch(/mailto:/i);
    expect(fullHtml).not.toMatch(/tel:/i);
    const placeholderPattern = new RegExp(["lorem", "ipsum"].join("\\s+"), "i");
    expect(fullText).not.toMatch(placeholderPattern);
    expect(fullText).not.toMatch(/\bGDPR\b|\bRODO\b/i);
    expect(fullText).toContain("a Big Four audit company");
  });
});
