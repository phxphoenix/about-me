import { z } from "zod";
import { OutboundLinkSchema } from "./site";

export const PortfolioPillarSchema = z.object({
  id: z.string().min(1),
  indexLabel: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
});
export type PortfolioPillar = z.infer<typeof PortfolioPillarSchema>;

export const QuickModuleCardSchema = z.object({
  href: z.enum(["/skills", "/sdlc", "/knowledge"]),
  title: z.string().min(1),
  summary: z.string().min(1),
  ctaLabel: z.string().min(1),
});
export type QuickModuleCard = z.infer<typeof QuickModuleCardSchema>;

export const ProfileDataSchema = z.object({
  pageTitle: z.literal("Home"),
  openingIntro: z.string().min(1),
  aboutParagraphs: z.array(z.string().min(1)).length(4),
  atAGlance: z.array(z.string().min(1)).length(4),
  certifications: z
    .array(
      z.object({
        code: z.enum(["PSPO", "PSM"]),
        fullName: z.string().min(1),
        note: z.string().min(1),
      })
    )
    .min(2),
  portfolioPillars: z.array(PortfolioPillarSchema).length(4),
  aiWorkflowSummary: z
    .array(
      z.object({
        title: z.string().min(1),
        description: z.string().min(1),
      })
    )
    .min(3),
  quickLinks: z.array(QuickModuleCardSchema).length(3),
  outboundLinks: z.array(OutboundLinkSchema).min(3),
});
export type ProfileData = z.infer<typeof ProfileDataSchema>;
