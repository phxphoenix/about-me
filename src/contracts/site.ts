import { z } from "zod";

export const ThemeModeSchema = z.enum(["light", "dark"]);
export type ThemeMode = z.infer<typeof ThemeModeSchema>;

export const NavItemSchema = z.object({
  href: z.enum(["/", "/skills", "/sdlc", "/knowledge"]),
  label: z
    .string()
    .min(1)
    .refine((value) => value !== "Hero Hub", {
      message: 'Navigation label must use "Home", never "Hero Hub"',
    }),
  shortLabel: z.string().min(1).optional(),
});
export type NavItem = z.infer<typeof NavItemSchema>;

export const OutboundLinkSchema = z.object({
  id: z.enum([
    "github-profile",
    "github-about-me",
    "agensi-creator",
    "agensi-pack-spec",
    "agensi-pack-ui",
    "agensi-pack-builder",
    "agensi-pack-stacks",
    "linkedin",
  ]),
  label: z.string().min(1),
  href: z
    .url()
    .refine((u) => u.startsWith("https://"), {
      message: "Outbound links must use https://",
    }),
  handle: z.string().min(1).optional(),
});
export type OutboundLink = z.infer<typeof OutboundLinkSchema>;

export const SITE_STORAGE_KEY = "phxphoenix-theme";
