import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { skillsAiRoles, skillsPortfolio } from "@/data/skills";
import { SkillsPortfolioView } from "@/features/skills/components/skills-portfolio-view";

export const metadata: Metadata = buildPageMetadata({
  title: "Skills Portfolio",
  description:
    "Explore the 4-pack Agensi AI Skills Portfolio (v2.2.0): 34 playbooks, 10 auto-detecting production tech stacks, 7 AI roles (+ optional Skill Curator), and visual architecture plates.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <SkillsPortfolioView
      portfolio={skillsPortfolio}
      roles={skillsAiRoles}
    />
  );
}
