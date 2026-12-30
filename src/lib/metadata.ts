import type { Metadata } from "next";
import { siteConfig } from "./site-config";

interface PageMetadataInput {
  title: string;
  description: string;
  path: "/" | "/skills" | "/sdlc" | "/knowledge";
}

export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} — ${siteConfig.handle}`;
  const canonicalUrl = `${siteConfig.siteUrl}${path === "/" ? "" : path}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.siteName,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
