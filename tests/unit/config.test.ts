import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { HTML_LANG, NAV_LINKS, SITE, SKILLS, SOCIAL_LINKS, getMailtoHref } from "@/shared/config/site";
import { getCvFileName, getCvPath } from "@/shared/lib/cv";

const PUBLIC_DIR = join(process.cwd(), "public");
const LOCALES = ["pt", "en"] as const;

describe("site config", () => {
  it("has a name and a valid e-mail", () => {
    expect(SITE.name.trim()).not.toBe("");
    expect(SITE.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(getMailtoHref()).toBe(`mailto:${SITE.email}`);
  });

  it("has a valid absolute site URL", () => {
    expect(() => new URL(SITE.url)).not.toThrow();
  });

  it("has https social links", () => {
    for (const [key, url] of Object.entries(SOCIAL_LINKS)) {
      expect(new URL(url).protocol, `${key} must be https`).toBe("https:");
    }
  });

  it("has anchor-only nav links", () => {
    expect(NAV_LINKS.length).toBeGreaterThan(0);
    for (const link of NAV_LINKS) {
      expect(link.href.startsWith("#"), `${link.href} must be an anchor`).toBe(true);
    }
  });

  it("has a unique, non-empty skill list", () => {
    expect(SKILLS.length).toBeGreaterThan(0);
    expect(new Set(SKILLS).size).toBe(SKILLS.length);
  });

  it("maps every locale to an html lang tag", () => {
    for (const locale of LOCALES) {
      expect(HTML_LANG[locale]?.trim()).toBeTruthy();
    }
  });
});

describe("résumé (CV) files", () => {
  it("resolves the right path per locale", () => {
    expect(getCvPath("pt")).toBe("/cv/cv-pt.pdf");
    expect(getCvPath("en")).toBe("/cv/cv-en.pdf");
    expect(getCvFileName("pt")).toMatch(/\.pdf$/);
    expect(getCvFileName("en")).toMatch(/\.pdf$/);
  });

  // Guards the "download button must never 404" requirement.
  for (const locale of LOCALES) {
    it(`ships a real PDF for "${locale}"`, () => {
      const file = join(PUBLIC_DIR, getCvPath(locale));
      expect(existsSync(file), `${file} is missing`).toBe(true);
      expect(statSync(file).size, `${file} is empty`).toBeGreaterThan(0);
      // A valid PDF always starts with the %PDF magic number.
      expect(readFileSync(file).subarray(0, 4).toString("latin1")).toBe("%PDF");
    });
  }
});

describe("brand assets", () => {
  for (const asset of ["brand/signature.png", "brand/profile.png"]) {
    it(`ships ${asset}`, () => {
      const file = join(PUBLIC_DIR, asset);
      expect(existsSync(file), `${file} is missing`).toBe(true);
      expect(statSync(file).size).toBeGreaterThan(0);
    });
  }
});

// Guards the link preview on LinkedIn / WhatsApp / X.
describe("Open Graph images", () => {
  for (const locale of LOCALES) {
    it(`ships og-${locale}.png as a valid PNG`, () => {
      const file = join(PUBLIC_DIR, `og-${locale}.png`);
      expect(existsSync(file), `${file} is missing`).toBe(true);
      expect(statSync(file).size).toBeGreaterThan(0);
      // PNG magic number: 89 50 4E 47
      expect(readFileSync(file).subarray(1, 4).toString("latin1")).toBe("PNG");
    });
  }
});
