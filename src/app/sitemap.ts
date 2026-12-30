import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

const ROUTES: ReadonlyArray<{
  path: string;
  priority: number;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
}> = [
  { path: "", priority: 1.0, changeFrequency: "monthly" },
  { path: "/skills", priority: 0.9, changeFrequency: "monthly" },
  { path: "/sdlc", priority: 0.9, changeFrequency: "monthly" },
  { path: "/knowledge", priority: 0.8, changeFrequency: "weekly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-30T00:00:00.000Z");

  return ROUTES.map((route) => ({
    url: `${siteConfig.siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
