import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { siteConfig } from "@/lib/site-config";
import {
  findBlockedTokenViolations,
  findDisallowedAgensiUrls,
  findDisallowedGithubUrls,
} from "./privacy-guard-helpers";

const PROJECT_ROOT = process.cwd();

const PRODUCTION_SRC_DIRS = [
  "src/app",
  "src/data",
  "src/features",
  "src/components",
  "src/lib",
  "src/contracts",
] as const;

const EXTRA_PUBLIC_FILES = ["public/theme-init.js"] as const;

function collectFiles(
  dirPath: string,
  extensions: ReadonlySet<string>,
  options?: { includeTests?: boolean }
): string[] {
  if (!existsSync(dirPath)) return [];
  const results: string[] = [];

  for (const entry of readdirSync(dirPath)) {
    if (entry === "node_modules") continue;
    if (!options?.includeTests && entry === "__tests__") continue;
    const fullPath = path.join(dirPath, entry);
    const stats = statSync(fullPath);
    if (stats.isDirectory()) {
      results.push(...collectFiles(fullPath, extensions, options));
    } else if (extensions.has(path.extname(entry))) {
      results.push(fullPath);
    }
  }

  return results;
}

function readEntries(absPaths: string[]): Array<{ relPath: string; content: string }> {
  return absPaths.map((absPath) => ({
    relPath: path.relative(PROJECT_ROOT, absPath).replace(/\\/g, "/"),
    content: readFileSync(absPath, "utf8"),
  }));
}

function getProductionFiles(): Array<{ relPath: string; content: string }> {
  const extensions = new Set([".ts", ".tsx", ".js", ".mjs", ".css"]);
  const filePaths: string[] = [];

  for (const relDir of PRODUCTION_SRC_DIRS) {
    filePaths.push(...collectFiles(path.join(PROJECT_ROOT, relDir), extensions));
  }

  for (const relFile of EXTRA_PUBLIC_FILES) {
    const abs = path.join(PROJECT_ROOT, relFile);
    if (existsSync(abs)) {
      filePaths.push(abs);
    }
  }

  return readEntries(filePaths);
}

function getAllSourceFilesIncludingTests(): Array<{ relPath: string; content: string }> {
  const extensions = new Set([".ts", ".tsx", ".js", ".mjs", ".css", ".md"]);
  const filePaths = collectFiles(path.join(PROJECT_ROOT, "src"), extensions, {
    includeTests: true,
  });

  for (const relFile of EXTRA_PUBLIC_FILES) {
    const abs = path.join(PROJECT_ROOT, relFile);
    if (existsSync(abs)) {
      filePaths.push(abs);
    }
  }

  return readEntries(filePaths);
}

function getDocsFiles(): Array<{ relPath: string; content: string }> {
  const filePaths = collectFiles(
    path.join(PROJECT_ROOT, "docs"),
    new Set([".md"]),
    { includeTests: true }
  );
  return readEntries(filePaths);
}

function getBuiltHtmlFiles(): Array<{ relPath: string; content: string }> {
  const nextAppDir = path.join(PROJECT_ROOT, ".next", "server", "app");
  if (!existsSync(nextAppDir)) return [];

  return readEntries(collectFiles(nextAppDir, new Set([".html"])));
}

describe("SEO Metadata Routes (AC-11)", () => {
  it("exports canonical robots.txt pointing to siteConfig.siteUrl sitemap", () => {
    const result = robots();
    expect(result.sitemap).toBe(`${siteConfig.siteUrl}/sitemap.xml`);
    expect(result.host).toBe(siteConfig.siteUrl);
    expect(result.rules).toEqual({ userAgent: "*", allow: "/" });
  });

  it("exports canonical sitemap.xml covering /, /skills, /sdlc, and /knowledge", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls).toEqual([
      siteConfig.siteUrl,
      `${siteConfig.siteUrl}/skills`,
      `${siteConfig.siteUrl}/sdlc`,
      `${siteConfig.siteUrl}/knowledge`,
    ]);
  });
});

describe("Privacy, Private-Repo Boundary & Security Guard (AC-2, AC-11)", () => {
  const prodFiles = getProductionFiles();
  const allSrcFiles = getAllSourceFilesIncludingTests();
  const docsFiles = getDocsFiles();
  const builtHtmlFiles = getBuiltHtmlFiles();

  it("scans non-empty production source files and theme-init.js", () => {
    expect(prodFiles.length).toBeGreaterThan(10);
    expect(prodFiles.some((f) => f.relPath === "public/theme-init.js")).toBe(true);
  });

  it("contains zero unsafe DOM/code execution sinks (dangerouslySetInnerHTML, innerHTML, outerHTML, eval, new Function)", () => {
    const forbiddenSinks = [
      /\bdangerouslySetInnerHTML\b/,
      /\binnerHTML\b/,
      /\bouterHTML\b/,
      /\beval\s*\(/,
      /\bnew\s+Function\b/,
    ];

    const violations: string[] = [];
    for (const file of prodFiles) {
      for (const pattern of forbiddenSinks) {
        if (pattern.test(file.content)) {
          violations.push(`${file.relPath}: matched ${pattern.source}`);
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("contains zero PII (mailto:, tel:, personal emails, phone numbers, GDPR clauses) and never uses 'Hero Hub'", () => {
    const forbiddenPatterns: Array<{ label: string; regex: RegExp }> = [
      { label: "mailto:", regex: /\bmailto:/i },
      { label: "tel:", regex: /\btel:/i },
      {
        label: "email address",
        regex: /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i,
      },
      {
        label: "phone number",
        regex: /(?:\+48|0048)[\s-]?\d{3}[\s-]?\d{3}[\s-]?\d{3}\b/,
      },
      {
        label: "GDPR consent clause",
        regex: /(?:wyrażam zgodę na przetwarzanie|gdpr consent|rodo clause)/i,
      },
      { label: "Hero Hub label", regex: /\bhero\s+hub\b/i },
    ];

    const violations: string[] = [];
    for (const file of [...prodFiles, ...builtHtmlFiles]) {
      for (const { label, regex } of forbiddenPatterns) {
        // src/contracts/site.ts intentionally rejects "Hero Hub" inside NavItemSchema.refine
        if (label === "Hero Hub label" && file.relPath === "src/contracts/site.ts") {
          continue;
        }
        if (regex.test(file.content)) {
          violations.push(`${file.relPath}: forbidden ${label}`);
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("enforces strict github.com URL allowlist (ONLY phxphoenix profile and about-me repo)", () => {
    const violations: string[] = [];

    for (const file of [...prodFiles, ...docsFiles, ...builtHtmlFiles]) {
      for (const disallowed of findDisallowedGithubUrls(file.content)) {
        violations.push(`${file.relPath}: disallowed GitHub URL ${disallowed}`);
      }
    }

    expect(violations).toEqual([]);
  });

  it("enforces strict agensi.io URL allowlist (creator hub + 4 canonical live pack URLs)", () => {
    const violations: string[] = [];

    for (const file of [...prodFiles, ...docsFiles, ...builtHtmlFiles]) {
      const allowSkillsPrefix = file.relPath.startsWith("src/contracts/");
      for (const disallowed of findDisallowedAgensiUrls(file.content, {
        allowSkillsPrefix,
      })) {
        if (
          file.relPath ===
            "docs/adr/0002-safe-tokenized-renderer-csp-and-privacy-guardrails.md" &&
          disallowed === "https://agensi.io/skills/*"
        ) {
          continue;
        }
        violations.push(`${file.relPath}: disallowed Agensi URL ${disallowed}`);
      }
    }

    expect(violations).toEqual([]);
  });

  it("contains zero raw Tailwind color palette leaks in production source files", () => {
    const rawPaletteRegex =
      /\b(?:bg|text|border|ring|from|to|via)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/;
    const violations: string[] = [];

    for (const file of prodFiles) {
      if (file.relPath === "src/app/globals.css") continue;
      if (rawPaletteRegex.test(file.content)) {
        violations.push(`${file.relPath}: raw Tailwind palette class detected`);
      }
    }

    expect(violations).toEqual([]);
  });

  it("contains zero target=_blank anchors missing rel=noopener noreferrer", () => {
    const targetBlankTagRegex = /<a\b[^>]*target=["']_blank["'][^>]*>/gi;
    const violations: string[] = [];

    for (const file of prodFiles) {
      const matches = file.content.match(targetBlankTagRegex) ?? [];
      for (const tag of matches) {
        if (!/rel=["'][^"']*noopener[^"']*noreferrer[^"']*["']/i.test(tag)) {
          violations.push(`${file.relPath}: <a> with target="_blank" missing rel="noopener noreferrer"`);
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("passes SHA-256 zero-plaintext blocked token hash guard across src/** (incl. __tests__), docs/**, and built HTML", () => {
    const scannedFiles = [...allSrcFiles, ...docsFiles, ...builtHtmlFiles];
    expect(docsFiles.length).toBeGreaterThan(0);

    const violations: string[] = [];
    for (const file of scannedFiles) {
      if (findBlockedTokenViolations(file.content).length > 0) {
        violations.push(`${file.relPath}: matched blocked token hash`);
      }
    }

    expect(violations).toEqual([]);
  });
});
