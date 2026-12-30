import { z } from "zod";

export const AgensiPricingModelSchema = z.enum(["free", "one-time"]);
export type AgensiPricingModel = z.infer<typeof AgensiPricingModelSchema>;

export const AgensiPackSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  priceLabel: z.string().min(1),
  priceUsd: z.number().nonnegative(),
  pricingModel: AgensiPricingModelSchema,
  version: z.literal("v2.2.0"),
  fileCount: z.number().int().positive(),
  funnelRole: z.string().min(1),
  category: z.string().min(1),
  secondaryCategory: z.string().min(1),
  agensiUrl: z
    .url()
    .refine((u) => u.startsWith("https://agensi.io/skills/"), {
      message: "Pack URLs must point to live https://agensi.io/skills/ pages",
    }),
  summary: z.string().min(1),
  highlights: z.array(z.string().min(1)).min(1),
  audience: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
});
export type AgensiPack = z.infer<typeof AgensiPackSchema>;

export const StackCategorySchema = z.enum([
  "Frontend & Web",
  "Backend & APIs",
  "Databases",
  "DevOps & Cloud",
  "AI & Guardrails",
]);
export type StackCategory = z.infer<typeof StackCategorySchema>;

export const StackFilterCategorySchema = z.union([
  z.literal("All"),
  StackCategorySchema,
]);
export type StackFilterCategory = z.infer<typeof StackFilterCategorySchema>;

export const ProductionStackSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().min(1),
  category: StackCategorySchema,
  shortSummary: z.string().min(1),
  capabilities: z.array(z.string().min(1)).min(1),
  tags: z.array(z.string().min(1)).min(1),
});
export type ProductionStack = z.infer<typeof ProductionStackSchema>;

export const VisualPlateSchema = z.object({
  id: z.enum(["overview", "ecosystem", "workflow"]),
  plateNumber: z.enum(["01", "02", "03"]),
  title: z.string().min(1),
  caption: z.string().min(1),
  src: z.string().regex(/^\/assets\/generated\/agensi-plate-[a-z0-9-]+\.png$/),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  alt: z.string().min(1),
});
export type VisualPlate = z.infer<typeof VisualPlateSchema>;

export const SkillsPortfolioSchema = z.object({
  version: z.literal("v2.2.0"),
  totals: z.object({
    packs: z.literal(4),
    playbooks: z.literal(34),
    techStacks: z.literal(10),
    aiRoles: z.literal(7),
    optionalRolesNote: z.string().min(1),
    aiToolsCount: z.literal(6),
  }),
  aiTools: z.array(z.string().min(1)).length(6),
  packs: z.array(AgensiPackSchema).length(4),
  productionStacks: z.array(ProductionStackSchema).length(10),
  plates: z.array(VisualPlateSchema).length(2),
});
export type SkillsPortfolio = z.infer<typeof SkillsPortfolioSchema>;
