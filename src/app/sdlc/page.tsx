import { sdlcShowcase } from "@/data/sdlc";
import { SdlcShowcaseView } from "@/features/sdlc/components/sdlc-showcase-view";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "SDLC Engine",
  description:
    "Explore the 8-stage, 7-role (+ optional Skill Curator) AI-assisted SDLC workflow, T0–T3 model routing, harmonized Plate 03 architecture diagram, and how this website was built with it.",
  path: "/sdlc",
});

export default function SdlcPage() {
  return <SdlcShowcaseView data={sdlcShowcase} />;
}
