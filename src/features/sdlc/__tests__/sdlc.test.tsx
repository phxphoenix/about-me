import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SdlcShowcaseSchema } from "@/contracts/sdlc";
import { sdlcShowcase } from "@/data/sdlc";
import { SdlcShowcaseView } from "@/features/sdlc/components/sdlc-showcase-view";
import { siteConfig } from "@/lib/site-config";

describe("sdlcShowcase data contract", () => {
  it("validates cleanly against SdlcShowcaseSchema", () => {
    const parsed = SdlcShowcaseSchema.parse(sdlcShowcase);

    expect(parsed.tracks).toHaveLength(4);
    expect(parsed.stages).toHaveLength(8);
    expect(parsed.coreRoles).toHaveLength(7);
    expect(parsed.optionalRole.optional).toBe(true);
    expect(parsed.routingTiers).toHaveLength(4);
    expect(parsed.workflowPlate).toMatchObject({
      id: "workflow",
      plateNumber: "03",
      src: "/assets/generated/agensi-plate-workflow.png",
      width: 2400,
      height: 3080,
    });
    expect(parsed.builtWithSdlc.repoUrl).toBe(siteConfig.aboutMeRepoUrl);
    expect(parsed.builtWithSdlc.flagshipPackUrl).toBe(
      siteConfig.agensiPackUrls.fullTeamBuilder
    );
    expect(parsed.builtWithSdlc.creatorHubUrl).toBe(siteConfig.agensiUrl);
  });
});

describe("SdlcShowcaseView", () => {
  it("renders all 4 adaptive tracks in plain English", () => {
    render(<SdlcShowcaseView data={sdlcShowcase} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "SDLC Engine" })
    ).toBeInTheDocument();

    for (const track of sdlcShowcase.tracks) {
      expect(screen.getByText(track.name)).toBeInTheDocument();
      expect(screen.getByText(track.whenToUse)).toBeInTheDocument();
    }
  });

  it("renders all 8 end-to-end SDLC stages in order", () => {
    render(<SdlcShowcaseView data={sdlcShowcase} />);

    const stagesSection = screen.getByRole("region", {
      name: /8 Core Stages/i,
    });
    const listItems = within(stagesSection).getAllByRole("listitem");
    expect(listItems).toHaveLength(8);

    sdlcShowcase.stages.forEach((stage, index) => {
      const expectedStep = String(stage.step).padStart(2, "0");
      expect(within(listItems[index]!).getByText(expectedStep)).toBeInTheDocument();
      expect(
        within(listItems[index]!).getByRole("heading", { name: stage.title })
      ).toBeInTheDocument();
      expect(
        within(listItems[index]!).getByText(stage.keyArtifact)
      ).toBeInTheDocument();
    });
  });

  it("renders all 7 core AI roles plus the optional Skill Curator role", () => {
    render(<SdlcShowcaseView data={sdlcShowcase} />);

    const rolesSection = screen.getByRole("region", {
      name: /7 Core AI Roles/i,
    });

    for (const role of sdlcShowcase.coreRoles) {
      expect(within(rolesSection).getByText(role.name)).toBeInTheDocument();
    }

    expect(
      within(rolesSection).getByText(sdlcShowcase.optionalRole.name)
    ).toBeInTheDocument();
    expect(within(rolesSection).getByText("Optional")).toBeInTheDocument();
  });

  it("renders T0-T3 model routing, cost profiles, Critic >= Author floor, and 3-round circuit breaker", () => {
    render(<SdlcShowcaseView data={sdlcShowcase} />);

    const routingSection = screen.getByRole("region", {
      name: /Smart Model & Cost Routing/i,
    });

    for (const tier of sdlcShowcase.routingTiers) {
      expect(within(routingSection).getByText(tier.tier)).toBeInTheDocument();
      expect(within(routingSection).getByText(tier.label)).toBeInTheDocument();
    }

    expect(within(routingSection).getByText("Saver")).toBeInTheDocument();
    expect(within(routingSection).getByText("Balanced")).toBeInTheDocument();
    expect(within(routingSection).getByText("Max")).toBeInTheDocument();
    expect(
      within(routingSection).getByText(/Critic >= Author Floor/i)
    ).toBeInTheDocument();
    expect(
      within(routingSection).getByText(/3-round rework circuit breaker/i)
    ).toBeInTheDocument();
  });

  it("renders Plate 03 with lazy loading and opens/closes accessible Lightbox with focus restore", async () => {
    const user = userEvent.setup();
    render(<SdlcShowcaseView data={sdlcShowcase} />);

    const plateImg = screen.getByAltText(sdlcShowcase.workflowPlate.alt);
    expect(plateImg).toHaveAttribute(
      "src",
      "/assets/generated/agensi-plate-workflow.png"
    );
    expect(plateImg).toHaveAttribute("width", "2400");
    expect(plateImg).toHaveAttribute("height", "3080");
    expect(plateImg).toHaveAttribute("loading", "lazy");

    const inspectButton = screen.getByRole("button", {
      name: /Inspect Plate 03/i,
    });
    await user.click(inspectButton);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(
      within(dialog).getByRole("heading", {
        name: sdlcShowcase.workflowPlate.title,
      })
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(inspectButton).toHaveFocus();
  });

  it("renders Built with this SDLC meta-showcase with canonical public links and rel=noopener noreferrer", () => {
    render(<SdlcShowcaseView data={sdlcShowcase} />);

    const metaSection = screen.getByRole("region", {
      name: /Built with this SDLC/i,
    });

    const flagshipLink = within(metaSection).getByRole("link", {
      name: /Full-Team AI Software Builder/i,
    });
    expect(flagshipLink).toHaveAttribute(
      "href",
      siteConfig.agensiPackUrls.fullTeamBuilder
    );
    expect(flagshipLink).toHaveAttribute("target", "_blank");
    expect(flagshipLink).toHaveAttribute("rel", "noopener noreferrer");

    const repoLink = within(metaSection).getByRole("link", {
      name: /Inspect Source Repository/i,
    });
    expect(repoLink).toHaveAttribute("href", siteConfig.aboutMeRepoUrl);
    expect(repoLink).toHaveAttribute("target", "_blank");
    expect(repoLink).toHaveAttribute("rel", "noopener noreferrer");

    const hubLink = within(metaSection).getByRole("link", {
      name: /Agensi Creator Hub/i,
    });
    expect(hubLink).toHaveAttribute("href", siteConfig.agensiUrl);
    expect(hubLink).toHaveAttribute("target", "_blank");
    expect(hubLink).toHaveAttribute("rel", "noopener noreferrer");
  });
});
