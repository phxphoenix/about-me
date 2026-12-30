import { createHash } from "node:crypto";
import { siteConfig } from "@/lib/site-config";

export const ALLOWED_GITHUB_URLS = new Set<string>([
  siteConfig.githubUrl,
  siteConfig.aboutMeRepoUrl,
]);

export const ALLOWED_AGENSI_URLS = new Set<string>([
  siteConfig.agensiUrl,
  ...Object.values(siteConfig.agensiPackUrls),
]);

/**
 * Zero-plaintext SHA-256 token denylist (lowercase trimmed tokens).
 * Add hex digests of sensitive employer or private-repo tokens here without
 * committing any restricted name in plaintext.
 */
export const BLOCKED_TOKEN_SHA256 = new Set<string>([
  "7462d85a9a7f34c9cf0623f49be4b3d85d56e989bc1c87544d3855d0a1a2df6b",
  "750d3a401b9d1324070ba9cba70720177c31c542e003be8c6cdc3a9e40a886bd",
  "52bcdd583f2361e56fb248d07730c5801cd21e889708dacdd45e827446ce4986",
]);

export function sha256Hex(token: string): string {
  return createHash("sha256").update(token.trim().toLowerCase()).digest("hex");
}

export function findBlockedTokenViolations(content: string): string[] {
  const tokenRegex = /[a-z0-9][a-z0-9-]{3,}/gi;
  const tokens = content.match(tokenRegex) ?? [];
  const matches: string[] = [];

  for (const token of tokens) {
    if (BLOCKED_TOKEN_SHA256.has(sha256Hex(token))) {
      matches.push("matched blocked token hash");
    }
  }

  return matches;
}

export function findDisallowedGithubUrls(content: string): string[] {
  const githubUrlRegex = /https?:\/\/(?:www\.)?github\.com\/[^\s"'`<>\\)]+/gi;
  const matches = content.match(githubUrlRegex) ?? [];
  const violations: string[] = [];

  for (const rawUrl of matches) {
    const cleaned = rawUrl.replace(/[.,;]+$/, "");
    if (!ALLOWED_GITHUB_URLS.has(cleaned)) {
      violations.push(cleaned);
    }
  }

  return violations;
}

export function findDisallowedAgensiUrls(
  content: string,
  options?: { allowSkillsPrefix?: boolean }
): string[] {
  const agensiUrlRegex = /https?:\/\/(?:www\.)?agensi\.io\/[^\s"'`<>\\)]+/gi;
  const matches = content.match(agensiUrlRegex) ?? [];
  const violations: string[] = [];

  for (const rawUrl of matches) {
    const cleaned = rawUrl.replace(/[.,;]+$/, "");
    if (options?.allowSkillsPrefix && cleaned === "https://agensi.io/skills/") {
      continue;
    }
    if (!ALLOWED_AGENSI_URLS.has(cleaned)) {
      violations.push(cleaned);
    }
  }

  return violations;
}
