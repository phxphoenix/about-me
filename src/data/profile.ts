import { type ProfileData, ProfileDataSchema } from "@/contracts/profile";
import { siteConfig } from "@/lib/site-config";

export const profileData: ProfileData = ProfileDataSchema.parse({
  pageTitle: "Home",
  openingIntro:
    "Hi, I'm Michał (@phxphoenix). Product Owner with 15+ years at a Big Four audit company, combining enterprise product leadership with AI-assisted workflows, reusable agent skills, and practical work with data, SQL, and Python.",
  aboutParagraphs: [
    "I spent over 15 years growing inside a Big Four audit company — starting in financial statement verification before stepping into team leadership. While leading a team, I began combining management work with writing requirements, driving practical improvements for our business applications, and testing new changes. From there, I moved into a full-time Product Owner role. That path gave me a grounded view of how finance, compliance, and day-to-day operations actually work, which still shapes how I build software today.",
    "Currently, I own an internal portfolio of enterprise web applications used by around 2,000 people. The products cover time allocation and billing, operational competencies and quality certification, compliance restrictions (Chinese Wall), and employee onboarding. As a certified PSPO and PSM, I work closely with Scrum development teams to turn complex business rules into clear, maintainable releases.",
    "Alongside my day job, I focus on AI-enhanced Product Ownership and structured software delivery. Under @phxphoenix on GitHub and Agensi, I build reusable AI skills and a full SDLC workflow designed to keep quality and security built into every step. I also like staying close to the technical side — using SQL and Python to inspect data and application logs, and steadily diving deeper into IT security.",
    "This site brings those threads together: a look at my work, my skill portfolio, the SDLC process behind this very website, and a growing reference base of practical notes I share as a bonus.",
  ],
  atAGlance: [
    "15+ years in a Big Four audit company",
    "~2,000 users across the enterprise app portfolio",
    "PSPO & PSM certified Product Owner",
    "4 Agensi packs · 34 playbooks — @phxphoenix AI Software Team portfolio",
  ],
  certifications: [
    {
      code: "PSPO",
      fullName: "Professional Scrum Product Owner",
      note: "Portfolio backlog ownership and value-ordered delivery.",
    },
    {
      code: "PSM",
      fullName: "Professional Scrum Master",
      note: "Iterative team cadence and clear working agreements.",
    },
  ],
  portfolioPillars: [
    {
      id: "time-allocation-billing",
      indexLabel: "01",
      title: "Time Allocation & Billing",
      summary:
        "Accurate recording of project hours, client billing rules, and finance reconciliation workflows across engagement teams.",
    },
    {
      id: "operational-competencies-quality",
      indexLabel: "02",
      title: "Operational Competencies & Quality Certification",
      summary:
        "Tracking practitioner skills, role readiness, and formal quality sign-offs required before engagements proceed.",
    },
    {
      id: "compliance-chinese-wall",
      indexLabel: "03",
      title: "Compliance Restrictions (Chinese Wall)",
      summary:
        "Enforcing strict independence rules and information barriers so sensitive engagements remain properly isolated.",
    },
    {
      id: "employee-onboarding-verification",
      indexLabel: "04",
      title: "Employee Onboarding & Verification",
      summary:
        "Guiding new hires and internal transfers through structured documentation, approvals, and access checks.",
    },
  ],
  aiWorkflowSummary: [
    {
      title: "Testable specifications first",
      description:
        "Every change starts from explicit scope boundaries and Given/When/Then acceptance criteria before implementation begins.",
    },
    {
      title: "Reusable agent skills",
      description:
        "Standards for architecture, UI craft, testing, and security live as versioned plugins instead of disappearing in one-off prompts.",
    },
    {
      title: "Close to data and security",
      description:
        "Hands-on SQL queries, Python log inspection, and web security checks help turn assumptions into verifiable facts.",
    },
  ],
  quickLinks: [
    {
      href: "/skills",
      title: "Skills Portfolio",
      summary:
        "Browse the 4-pack Agensi v2.2.0 lineup — 10 production stacks, 7 AI roles (+ optional Curator), and 6 AI tools — with visual architecture plates.",
      ctaLabel: "Open Skills Portfolio",
    },
    {
      href: "/sdlc",
      title: "SDLC Engine",
      summary:
        "See how adaptive tracks, design contracts, model routing, and parallel QA/SecOps gates work together — including on this site.",
      ctaLabel: "Inspect SDLC Engine",
    },
    {
      href: "/knowledge",
      title: "Knowledge Base",
      summary:
        "An empty-ready reference engine for Python, Terminal, SQL, and IT Security with instant search and 1-click snippet copying.",
      ctaLabel: "Search Knowledge Base",
    },
  ],
  outboundLinks: [
    {
      id: "github-profile",
      label: "GitHub",
      href: siteConfig.githubUrl,
      handle: "@phxphoenix",
    },
    {
      id: "agensi-creator",
      label: "Agensi",
      href: siteConfig.agensiUrl,
      handle: "@phxphoenix",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: siteConfig.linkedinUrl,
      handle: "Michał Pasikowski",
    },
  ],
});
