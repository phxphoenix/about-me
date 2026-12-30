import type { SkillsPortfolio } from "@/contracts/skills";
import type { SkillsAiRole } from "@/data/skills";
import { AgensiPacksGrid } from "./agensi-packs-grid";
import { AiRolesRoster } from "./ai-roles-roster";
import { ProductionStacksExplorer } from "./production-stacks-explorer";
import { SkillsMasthead } from "./skills-masthead";
import { SkillsPlatesSection } from "./skills-plates-section";

export interface SkillsPortfolioViewProps {
  portfolio: SkillsPortfolio;
  roles: readonly SkillsAiRole[];
}

export function SkillsPortfolioView({
  portfolio,
  roles,
}: SkillsPortfolioViewProps) {
  return (
    <div className="mx-auto w-full max-w-[74rem] px-5 pt-10 pb-20 md:px-8">
      <SkillsMasthead portfolio={portfolio} />
      <AgensiPacksGrid packs={portfolio.packs} />
      <ProductionStacksExplorer stacks={portfolio.productionStacks} />
      <SkillsPlatesSection plates={portfolio.plates} />
      <AiRolesRoster
        roles={roles}
        optionalRolesNote={portfolio.totals.optionalRolesNote}
      />
    </div>
  );
}
