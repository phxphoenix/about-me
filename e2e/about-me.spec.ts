import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES = [
  { path: "/", label: "Home", expectedImages: ["malachite-agate-banner.jpg"] },
  {
    path: "/skills",
    label: "Skills Portfolio",
    expectedImages: ["agensi-plate-overview.png", "agensi-plate-ecosystem.png"],
  },
  {
    path: "/sdlc",
    label: "SDLC Engine",
    expectedImages: ["agensi-plate-workflow.png"],
  },
  { path: "/knowledge", label: "Knowledge Base", expectedImages: [] },
] as const;

const VIEWPORTS = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
] as const;

const THEMES = ["light", "dark"] as const;

async function setTheme(page: Page, theme: "light" | "dark") {
  await page.evaluate((nextTheme) => {
    window.localStorage.setItem("phxphoenix-theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  }, theme);
}

async function waitForFontsAndImages(page: Page) {
  await page.evaluate(() => document.fonts.ready);

  const imgCount = await page.locator("img").count();
  for (let i = 0; i < imgCount; i++) {
    const img = page.locator("img").nth(i);
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(
        () =>
          img.evaluate(
            (el: HTMLImageElement) => el.complete && el.naturalWidth > 0
          ),
        { timeout: 10_000 }
      )
      .toBe(true);
  }
}

test.describe("Security Headers, SEO Metadata & 404 Page (AC-11)", () => {
  test("returns strict security headers on all 4 static routes", async ({
    request,
  }) => {
    for (const route of ROUTES) {
      const response = await request.get(route.path);
      expect(response.status(), `status for ${route.path}`).toBe(200);

      const headers = response.headers();
      expect(headers["content-security-policy"]).toContain("default-src 'self'");
      expect(headers["content-security-policy"]).toContain(
        "frame-ancestors 'none'"
      );
      expect(headers["x-frame-options"]).toBe("DENY");
      expect(headers["x-content-type-options"]).toBe("nosniff");
      expect(headers["referrer-policy"]).toBe(
        "strict-origin-when-cross-origin"
      );
    }
  });

  test("serves canonical /robots.txt and /sitemap.xml", async ({ request }) => {
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain(
      "https://about-phxphoenix.vercel.app/sitemap.xml"
    );

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("https://about-phxphoenix.vercel.app");
    expect(sitemapText).toContain("https://about-phxphoenix.vercel.app/skills");
    expect(sitemapText).toContain("https://about-phxphoenix.vercel.app/sdlc");
    expect(sitemapText).toContain(
      "https://about-phxphoenix.vercel.app/knowledge"
    );
  });

  test("renders bespoke 404 page with navigation back to Home and Knowledge Base", async ({
    page,
  }) => {
    const response = await page.goto("/this-route-does-not-exist-404");
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: /this page does not exist/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /back to home/i })
    ).toHaveAttribute("href", "/");
    await expect(
      page.getByRole("link", { name: /open knowledge base/i })
    ).toHaveAttribute("href", "/knowledge");
  });
});

test.describe("Multi-Viewport Geometry, Asset Integrity & WCAG 2.1 AA Parity (AC-10)", () => {
  for (const viewport of VIEWPORTS) {
    for (const theme of THEMES) {
      test(`${viewport.name} (${viewport.width}x${viewport.height}) · ${theme} mode passes overflow, image, console & axe-core checks on all 4 routes`, async ({
        page,
      }) => {
        await page.setViewportSize({
          width: viewport.width,
          height: viewport.height,
        });

        const consoleErrors: string[] = [];
        const pageErrors: string[] = [];
        page.on("console", (msg) => {
          if (msg.type() === "error") consoleErrors.push(msg.text());
        });
        page.on("pageerror", (err) => {
          pageErrors.push(String(err));
        });

        await page.addInitScript((initialTheme: string) => {
          window.localStorage.setItem("phxphoenix-theme", initialTheme);
        }, theme);

        for (const route of ROUTES) {
          await page.goto(route.path, { waitUntil: "networkidle" });
          await setTheme(page, theme);

          await expect(page.locator("html")).toHaveAttribute(
            "data-theme",
            theme
          );

          await waitForFontsAndImages(page);

          // Verify expected static assets loaded with naturalWidth > 0
          for (const filename of route.expectedImages) {
            const img = page.locator(`img[src*="${filename}"]`).first();
            await expect(img).toBeVisible();
            const naturalWidth = await img.evaluate(
              (el: HTMLImageElement) => el.naturalWidth
            );
            expect(
              naturalWidth,
              `${filename} on ${route.path} should load`
            ).toBeGreaterThan(0);
          }

          // Zero horizontal overflow
          const overflow = await page.evaluate(() => ({
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth,
          }));
          expect(
            overflow.scrollWidth,
            `horizontal overflow on ${route.path} (${viewport.name}, ${theme})`
          ).toBeLessThanOrEqual(overflow.clientWidth + 1);

          // WCAG 2.1 AA automated audit via @axe-core/playwright
          const axeResults = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
            .analyze();

          const seriousOrCritical = axeResults.violations.filter(
            (v) => v.impact === "serious" || v.impact === "critical"
          );
          expect(
            seriousOrCritical,
            `axe-core violations on ${route.path} (${viewport.name}, ${theme}): ${JSON.stringify(
              seriousOrCritical.map((v) => ({
                id: v.id,
                impact: v.impact,
                nodes: v.nodes.length,
              }))
            )}`
          ).toEqual([]);
        }

        expect(consoleErrors, "console errors").toEqual([]);
        expect(pageErrors, "uncaught page errors").toEqual([]);
      });
    }
  }
});

test.describe("Interactive User Journeys (AC-1, AC-3..AC-8, AC-10)", () => {
  test("Theme toggle switches light <-> dark and persists across reload", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    await page.getByRole("button", { name: /switch to dark theme/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.getByRole("button", { name: /switch to light theme/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });

  test("/skills 10-stack category & keyword filter, empty state, Reset filters, and Plate 01/02 Lightbox", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/skills", { waitUntil: "networkidle" });

    await expect(
      page.getByText("Showing 10 of 10 production stacks")
    ).toBeVisible();

    // Category filter
    await page
      .getByRole("group", { name: /filter stacks by category/i })
      .getByRole("button", { name: "Databases" })
      .click();
    await expect(
      page.getByText("Showing 2 of 10 production stacks")
    ).toBeVisible();

    // Combined keyword filter
    const stackSearch = page.getByLabel(/search production tech stacks/i);
    await stackSearch.fill("postgres");
    await expect(
      page.getByText("Showing 1 of 10 production stacks")
    ).toBeVisible();

    // Non-matching query -> empty state -> Reset filters
    await stackSearch.fill("zzzz-nonexistent");
    await expect(
      page.getByRole("heading", { name: /no tech stacks match that filter/i })
    ).toBeVisible();

    await page.getByRole("button", { name: /reset filters/i }).click();
    await expect(
      page.getByText("Showing 10 of 10 production stacks")
    ).toBeVisible();

    // Plate 01 Lightbox open -> >= 44x44px close button -> Escape closes & restores focus
    const plate01Trigger = page.getByRole("button", {
      name: /inspect plate 01/i,
    });
    await plate01Trigger.scrollIntoViewIfNeeded();
    await plate01Trigger.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("aria-modal", "true");

    const closeBtn = dialog.getByRole("button", {
      name: /close full-resolution view/i,
    });
    const closeBox = await closeBtn.boundingBox();
    expect(closeBox?.width ?? 0).toBeGreaterThanOrEqual(44);
    expect(closeBox?.height ?? 0).toBeGreaterThanOrEqual(44);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(plate01Trigger).toBeFocused();

    // Plate 02 Lightbox open -> Escape closes & restores focus
    const plate02Trigger = page.getByRole("button", {
      name: /inspect plate 02/i,
    });
    await plate02Trigger.scrollIntoViewIfNeeded();
    await plate02Trigger.click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(plate02Trigger).toBeFocused();
  });

  test("/sdlc Plate 03 Lightbox open, >= 44x44px Close button, backdrop click, and focus restore", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/sdlc", { waitUntil: "networkidle" });

    const plate03Trigger = page.getByRole("button", {
      name: /inspect plate 03/i,
    });
    await plate03Trigger.scrollIntoViewIfNeeded();
    await plate03Trigger.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("aria-modal", "true");

    const closeBtn = dialog.getByRole("button", {
      name: /close full-resolution view/i,
    });
    const closeBox = await closeBtn.boundingBox();
    expect(closeBox?.width ?? 0).toBeGreaterThanOrEqual(44);
    expect(closeBox?.height ?? 0).toBeGreaterThanOrEqual(44);

    // Close via Close button & verify focus restored
    await closeBtn.click();
    await expect(dialog).toBeHidden();
    await expect(plate03Trigger).toBeFocused();

    // Re-open & close via backdrop click
    await plate03Trigger.click();
    await expect(dialog).toBeVisible();
    await dialog.click({ position: { x: 4, y: 4 } });
    await expect(dialog).toBeHidden();
    await expect(plate03Trigger).toBeFocused();
  });

  test("/knowledge SQL 3-dialect tabs, SQLite tracks, multi-block Copy, live search, and empty-ready Postgres/MySQL", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/knowledge", { waitUntil: "networkidle" });

    // Switch top-level topic to SQL
    const topicTabs = page.getByRole("tablist", {
      name: /knowledge base topics/i,
    });
    await topicTabs.getByRole("tab", { name: "SQL" }).click();

    // Verify 3 SQL dialect tabs in exact order with SQLite selected by default
    const subTabs = page.getByRole("tablist", { name: /sub-topics/i });
    const dialectTabs = subTabs.getByRole("tab");
    await expect(dialectTabs).toHaveCount(3);
    await expect(dialectTabs.nth(0)).toHaveText("SQLite");
    await expect(dialectTabs.nth(0)).toHaveAttribute("aria-selected", "true");
    await expect(dialectTabs.nth(1)).toHaveText("Postgres SQL");
    await expect(dialectTabs.nth(2)).toHaveText("MySQL");

    // Verify Level 3 SQLite track switcher: Fundamentals (default) & Beyond the Basics
    const trackTabs = page.getByRole("tablist", { name: /sqlite tracks/i });
    const fundamentalsTab = trackTabs.getByRole("tab", { name: "Fundamentals" });
    const beyondTab = trackTabs.getByRole("tab", { name: "Beyond the Basics" });
    await expect(fundamentalsTab).toHaveAttribute("aria-selected", "true");
    await expect(beyondTab).toHaveAttribute("aria-selected", "false");

    const status = page.locator("#kb-search-status");
    await expect(status).toContainText(
      /showing 42 notes in sql · sqlite · fundamentals/i
    );

    // Search inside a table cell / secondary code block in Fundamentals
    const searchInput = page.getByLabel("Search Information");
    await expect(searchInput).toBeVisible();
    await searchInput.fill("JULIANDAY");
    await expect(status).toContainText(/showing \d+ of 42 matching notes?/i);

    // Verify multi-block entry has >= 2 Copy buttons with >= 44x44px touch targets
    const firstArticle = page.locator("article").first();
    const copyButtons = firstArticle.getByRole("button", {
      name: /copy snippet to clipboard/i,
    });
    const copyCount = await copyButtons.count();
    expect(copyCount).toBeGreaterThanOrEqual(2);

    const secondCopyBtn = copyButtons.nth(1);
    const copyBox = await secondCopyBtn.boundingBox();
    expect(copyBox?.width ?? 0).toBeGreaterThanOrEqual(44);
    expect(copyBox?.height ?? 0).toBeGreaterThanOrEqual(44);

    await secondCopyBtn.click();
    await expect(
      firstArticle.getByRole("button", { name: /copied/i })
    ).toHaveCount(1);

    // Non-matching query shows EmptyState + Clear search restores Fundamentals
    await searchInput.fill("zzzz-no-match-999");
    await expect(
      page.getByRole("heading", {
        name: /no reference notes matched your search/i,
      })
    ).toBeVisible();
    await page.getByRole("button", { name: /clear search/i }).click();
    await expect(searchInput).toHaveValue("");
    await expect(status).toContainText(
      /showing 42 notes in sql · sqlite · fundamentals/i
    );

    // Switch to Beyond the Basics track and search across its entries
    await beyondTab.click();
    await expect(beyondTab).toHaveAttribute("aria-selected", "true");
    await expect(status).toContainText(
      /showing 23 notes in sql · sqlite · beyond the basics/i
    );
    await searchInput.fill("WITH RECURSIVE");
    await expect(status).toContainText(/showing \d+ of 23 matching notes?/i);
    await searchInput.fill("");

    // Switch to Postgres SQL -> no Level 3 track bar, EmptyState visible
    await subTabs.getByRole("tab", { name: "Postgres SQL" }).click();
    await expect(trackTabs).toBeHidden();
    await expect(
      page.getByRole("heading", { name: /ready for future notes/i })
    ).toBeVisible();

    // Switch to MySQL -> no Level 3 track bar, EmptyState visible
    await subTabs.getByRole("tab", { name: "MySQL" }).click();
    await expect(trackTabs).toBeHidden();
    await expect(
      page.getByRole("heading", { name: /ready for future notes/i })
    ).toBeVisible();

    // Backward compatibility: Python still works with 1-click Copy
    await topicTabs.getByRole("tab", { name: "Python" }).click();
    await expect(status).toContainText(/showing \d+ notes? in python/i);
    const pyCopyBtn = page
      .getByRole("button", { name: /copy snippet to clipboard/i })
      .first();
    await pyCopyBtn.click();
    await expect(
      page.getByRole("button", { name: /copied/i }).first()
    ).toBeVisible();
  });

  test("/knowledge SQLite tables and multi-block entries pass overflow & axe-core on mobile (390x844) and desktop (1440x900) in Light & Dark modes", async ({
    page,
  }) => {
    const sqlViewports = [
      { name: "mobile", width: 390, height: 844 },
      { name: "desktop", width: 1440, height: 900 },
    ] as const;

    for (const viewport of sqlViewports) {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });

      for (const theme of THEMES) {
        await page.goto("/knowledge", { waitUntil: "networkidle" });
        await setTheme(page, theme);
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);

        await page
          .getByRole("tablist", { name: /knowledge base topics/i })
          .getByRole("tab", { name: "SQL" })
          .click();
        await expect(
          page.getByRole("tablist", { name: /sqlite tracks/i })
        ).toBeVisible();

        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(
          overflow.scrollWidth,
          `horizontal overflow on /knowledge SQLite (${viewport.name}, ${theme})`
        ).toBeLessThanOrEqual(overflow.clientWidth + 1);

        const axeResults = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();

        const seriousOrCritical = axeResults.violations.filter(
          (v) => v.impact === "serious" || v.impact === "critical"
        );
        expect(
          seriousOrCritical,
          `axe-core violations on /knowledge SQLite (${viewport.name}, ${theme}): ${JSON.stringify(
            seriousOrCritical.map((v) => ({
              id: v.id,
              impact: v.impact,
              nodes: v.nodes.length,
            }))
          )}`
        ).toEqual([]);
      }
    }
  });
});
