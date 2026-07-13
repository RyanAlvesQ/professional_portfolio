import { expect, test } from "@playwright/test";
import { PROJECTS } from "@content/projects";
import { MASTERS_COURSES } from "@content/masters";

const LOCALES = [
  { locale: "pt", htmlLang: "pt-BR", cv: "/cv/cv-pt.pdf" },
  { locale: "en", htmlLang: "en", cv: "/cv/cv-en.pdf" },
] as const;

// The middleware negotiates the locale from the browser's Accept-Language,
// falling back to the default locale (pt) for anything it doesn't support.
test.describe("locale negotiation", () => {
  test.describe("pt-BR browser", () => {
    test.use({ locale: "pt-BR" });
    test("redirects / to /pt", async ({ page }) => {
      await page.goto("/");
      await expect(page).toHaveURL(/\/pt$/);
    });
  });

  test.describe("en-US browser", () => {
    test.use({ locale: "en-US" });
    test("redirects / to /en", async ({ page }) => {
      await page.goto("/");
      await expect(page).toHaveURL(/\/en$/);
    });
  });

  test.describe("unsupported language falls back to the default", () => {
    test.use({ locale: "ja-JP" });
    test("redirects / to /pt", async ({ page }) => {
      await page.goto("/");
      await expect(page).toHaveURL(/\/pt$/);
    });
  });
});

test.describe("routing & i18n", () => {
  for (const { locale, htmlLang, cv } of LOCALES) {
    test(`/${locale} renders with lang="${htmlLang}"`, async ({ page }) => {
      await page.goto(`/${locale}`);
      await expect(page.locator("html")).toHaveAttribute("lang", htmlLang);
      await expect(page.locator("h1")).toBeVisible();
    });

    test(`/${locale} serves the matching résumé`, async ({ page }) => {
      await page.goto(`/${locale}`);
      const cvLink = page.locator(`a[href="${cv}"][download]`);
      await expect(cvLink).toBeVisible();
    });
  }

  test("language switcher preserves the route", async ({ page }) => {
    await page.goto("/pt");
    await page.getByRole("button", { name: /inglês|English/i }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("exposes hreflang alternates", async ({ page }) => {
    await page.goto("/pt");
    for (const hreflang of ["pt", "en", "x-default"]) {
      await expect(
        page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`),
      ).toHaveCount(1);
    }
  });
});

test.describe("content rendering", () => {
  test("renders every project from content/projects.ts", async ({ page }) => {
    await page.goto("/pt");
    const cards = page.locator("#projects > div > ul > li > article");
    await expect(cards).toHaveCount(PROJECTS.length);

    // Featured projects must show the star badge.
    const featured = PROJECTS.filter((p) => p.featured);
    await expect(page.locator("#projects svg.lucide-star")).toHaveCount(featured.length);
  });

  test("renders every master's course", async ({ page }) => {
    await page.goto("/pt");
    await expect(page.locator("#masters-heading")).toBeVisible();
    await expect(page.locator("#projects h4")).toHaveCount(MASTERS_COURSES.length);
  });

  test("every external link is safe (noopener noreferrer)", async ({ page }) => {
    await page.goto("/pt");
    const external = page.locator('a[target="_blank"]');
    const count = await external.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(external.nth(i)).toHaveAttribute("rel", /noopener/);
      await expect(external.nth(i)).toHaveAttribute("rel", /noreferrer/);
    }
  });

  test("all images have an alt attribute", async ({ page }) => {
    await page.goto("/pt");
    const images = page.locator("img");
    const count = await images.count();
    for (let i = 0; i < count; i++) {
      await expect(images.nth(i)).toHaveAttribute("alt");
    }
  });
});

test.describe("responsiveness", () => {
  // The portfolio must never scroll horizontally — a hard requirement.
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/pt");
      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(scrollWidth, `overflows by ${scrollWidth - clientWidth}px`).toBeLessThanOrEqual(
        clientWidth + 1,
      );
    });
  }

  // The hero sits inside `overflow-hidden`, so clipped text would NOT show up as
  // page-level horizontal scroll. Assert the roles fit their own box.
  for (const width of [320, 375, 768]) {
    test(`hero roles are not clipped at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/pt");
      const roles = page.locator("#hero-roles");
      await expect(roles).toBeVisible();
      const { scrollWidth, clientWidth } = await roles.evaluate((el) => ({
        scrollWidth: el.scrollWidth,
        clientWidth: el.clientWidth,
      }));
      expect(
        scrollWidth,
        `roles overflow their container by ${scrollWidth - clientWidth}px`,
      ).toBeLessThanOrEqual(clientWidth + 1);
    });
  }

  test("collapses the nav into a menu button on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/pt");
    const toggle = page.getByRole("button", { name: /menu/i });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
  });
});

test.describe("static assets & SEO", () => {
  for (const { locale, cv } of LOCALES) {
    test(`${cv} is downloadable (${locale})`, async ({ request }) => {
      const res = await request.get(cv);
      expect(res.status()).toBe(200);
      expect(res.headers()["content-type"]).toContain("application/pdf");
    });
  }

  for (const path of ["/sitemap.xml", "/robots.txt"]) {
    test(`${path} is served`, async ({ request }) => {
      const res = await request.get(path);
      expect(res.status()).toBe(200);
    });
  }

  test("sitemap lists both locales", async ({ request }) => {
    const body = await (await request.get("/sitemap.xml")).text();
    expect(body).toContain("/pt");
    expect(body).toContain("/en");
  });
});
