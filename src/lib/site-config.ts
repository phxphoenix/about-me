export const siteConfig = {
  siteName: "about-phxphoenix",
  siteTitle: "Michał (@phxphoenix) — Product Owner, Agensi Skills & SDLC Hub",
  siteDescription:
    "Product Owner with 15+ years at a Big Four audit company, showcasing the 4-pack Agensi AI Skills Portfolio (v2.2.0), SDLC Engine workflow, and copy-ready technical reference notes.",
  siteUrl: "https://about-phxphoenix.vercel.app",
  handle: "@phxphoenix",
  ownerName: "Michał",
  agensiUrl: "https://agensi.io/creators/phxphoenix",
  githubUrl: "https://github.com/phxphoenix",
  aboutMeRepoUrl: "https://github.com/phxphoenix/about-me",
  linkedinUrl: "https://www.linkedin.com/in/micha%C5%82-pasikowski-56b691171/",
  agensiPackUrls: {
    specStarter:
      "https://agensi.io/skills/app-idea-to-build-spec-scope-acceptance-tests-tech-plan",
    uiStudio:
      "https://agensi.io/skills/ui-app-designer-pro-design-systems-mockups-visual-qa",
    fullTeamBuilder:
      "https://agensi.io/skills/full-team-ai-software-builder-specs-ui-code-qa-gates",
    productionStacks:
      "https://agensi.io/skills/production-stack-playbooks-ts-python-go-sql-devops-ai",
  },
} as const;

export const primaryNavItems = [
  { href: "/", label: "Home" },
  { href: "/skills", label: "Skills Portfolio" },
  { href: "/sdlc", label: "SDLC Engine" },
  { href: "/knowledge", label: "Knowledge Base" },
] as const;

export const allowedExternalHosts = [
  "github.com",
  "agensi.io",
  "www.linkedin.com",
] as const;

export function isSafeHttpsUrl(href: string): boolean {
  try {
    const parsed = new URL(href);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}
