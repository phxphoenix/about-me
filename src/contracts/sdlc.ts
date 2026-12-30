import { z } from "zod";
import { VisualPlateSchema } from "./skills";

export const SdlcTrackSchema = z.object({
  id: z.enum(["quick", "debug", "feature", "greenfield"]),
  name: z.string().min(1),
  whenToUse: z.string().min(1),
  keyGates: z.string().min(1),
});
export type SdlcTrack = z.infer<typeof SdlcTrackSchema>;

export const SdlcRoleSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().min(1),
  responsibility: z.string().min(1),
  optional: z.boolean().default(false),
});
export type SdlcRole = z.infer<typeof SdlcRoleSchema>;

export const SdlcStageSchema = z.object({
  step: z.number().int().min(1).max(8),
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  leadRole: z.string().min(1),
  keyArtifact: z.string().min(1),
  guardrail: z.string().min(1),
});
export type SdlcStage = z.infer<typeof SdlcStageSchema>;

export const ModelTierCardSchema = z.object({
  tier: z.enum(["T0", "T1", "T2", "T3"]),
  label: z.string().min(1),
  typicalUse: z.string().min(1),
  defaultEffort: z.string().min(1),
});
export type ModelTierCard = z.infer<typeof ModelTierCardSchema>;

export const SdlcShowcaseSchema = z.object({
  tracks: z.array(SdlcTrackSchema).length(4),
  coreRoles: z.array(SdlcRoleSchema).length(7),
  optionalRole: SdlcRoleSchema,
  stages: z.array(SdlcStageSchema).length(8),
  routingTiers: z.array(ModelTierCardSchema).length(4),
  criticFloorNote: z.string().min(1),
  workflowPlate: VisualPlateSchema,
  builtWithSdlc: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    repoUrl: z
      .url()
      .refine((u) => u === "https://github.com/phxphoenix/about-me", {
        message: "Repository link must point to https://github.com/phxphoenix/about-me",
      }),
    flagshipPackUrl: z
      .url()
      .refine((u) => u.startsWith("https://agensi.io/skills/"), {
        message: "Flagship pack URL must point to a live https://agensi.io/skills/ page",
      }),
    creatorHubUrl: z
      .url()
      .refine((u) => u === "https://agensi.io/creators/phxphoenix", {
        message: "Creator hub URL must point to https://agensi.io/creators/phxphoenix",
      }),
    highlights: z
      .array(
        z.object({
          phase: z.string().min(1),
          artifact: z.string().min(1),
          outcome: z.string().min(1),
        })
      )
      .min(4),
  }),
});
export type SdlcShowcase = z.infer<typeof SdlcShowcaseSchema>;
