import { describe, expect, it } from "vitest";
import { joinCodeLines, tokenizeCode } from "@/lib/code-tokenizer";
import { isSafeHttpsUrl, primaryNavItems, siteConfig } from "@/lib/site-config";
import { parseThemeMode } from "@/lib/theme";

describe("siteConfig", () => {
  it("locks canonical public URLs and all 4 live Agensi pack URLs", () => {
    expect(siteConfig.agensiUrl).toBe("https://agensi.io/creators/phxphoenix");
    expect(siteConfig.githubUrl).toBe("https://github.com/phxphoenix");
    expect(siteConfig.aboutMeRepoUrl).toBe(
      "https://github.com/phxphoenix/about-me"
    );
    expect(siteConfig.linkedinUrl).toBe(
      "https://www.linkedin.com/in/micha%C5%82-pasikowski-56b691171/"
    );

    const packUrls = Object.values(siteConfig.agensiPackUrls);
    expect(packUrls).toHaveLength(4);
    for (const url of packUrls) {
      expect(url.startsWith("https://agensi.io/skills/")).toBe(true);
    }
  });

  it("labels root route as Home (never Hero Hub)", () => {
    expect(primaryNavItems[0]).toEqual({ href: "/", label: "Home" });
    expect(primaryNavItems.map((item) => item.label)).not.toContain("Hero Hub");
  });

  it("validates https URLs strictly", () => {
    expect(isSafeHttpsUrl("https://agensi.io/creators/phxphoenix")).toBe(true);
    expect(isSafeHttpsUrl("http://agensi.io/creators/phxphoenix")).toBe(false);
    expect(isSafeHttpsUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpsUrl("mailto:test@example.com")).toBe(false);
    expect(isSafeHttpsUrl("not a url")).toBe(false);
  });
});

describe("parseThemeMode", () => {
  it("returns dark only for exact string 'dark' and defaults to light", () => {
    expect(parseThemeMode("dark")).toBe("dark");
    expect(parseThemeMode("light")).toBe("light");
    expect(parseThemeMode(null)).toBe("light");
    expect(parseThemeMode("system")).toBe("light");
  });
});

describe("tokenizeCode", () => {
  it("round-trips SQL, Python, bash, and HTTP snippets cleanly without HTML mutation", () => {
    const sql = "SELECT dept, COUNT(*) AS total FROM logs -- active rows";
    const sqlLines = tokenizeCode(sql, "sql");
    expect(joinCodeLines(sqlLines)).toBe(sql);
    expect(sqlLines[0]?.tokens.some((t) => t.kind === "keyword" && t.value === "SELECT")).toBe(true);
    expect(sqlLines[0]?.tokens.some((t) => t.kind === "comment")).toBe(true);

    const bash = "grep -rn 'timeout' ./logs # inspect errors";
    const bashLines = tokenizeCode(bash, "bash");
    expect(joinCodeLines(bashLines)).toBe(bash);
    expect(bashLines[0]?.tokens.some((t) => t.kind === "command" && t.value === "grep")).toBe(true);
    expect(bashLines[0]?.tokens.some((t) => t.kind === "flag" && t.value === "-rn")).toBe(true);
    expect(bashLines[0]?.tokens.some((t) => t.kind === "string")).toBe(true);

    const xssPayload = "<script>alert('xss')</script>";
    const xssLines = tokenizeCode(xssPayload, "text");
    expect(joinCodeLines(xssLines)).toBe(xssPayload);
    expect(xssLines[0]?.tokens).toEqual([{ kind: "plain", value: xssPayload }]);
  });

  it("handles escaped quotes and unclosed backslash-heavy strings in linear time", () => {
    const escaped = `print("hello \\"world\\"")`;
    const escapedLines = tokenizeCode(escaped, "python");
    expect(joinCodeLines(escapedLines)).toBe(escaped);
    expect(escapedLines[0]?.tokens.some((t) => t.kind === "string")).toBe(true);

    const singleEscaped = `echo 'it\\'s ok'`;
    const singleLines = tokenizeCode(singleEscaped, "bash");
    expect(joinCodeLines(singleLines)).toBe(singleEscaped);
    expect(singleLines[0]?.tokens.some((t) => t.kind === "string")).toBe(true);

    const adversarial = `"${"\\".repeat(500)}`;
    const start = performance.now();
    const lines = tokenizeCode(adversarial, "python");
    const elapsedMs = performance.now() - start;
    expect(joinCodeLines(lines)).toBe(adversarial);
    expect(elapsedMs).toBeLessThan(200);
  });
});
