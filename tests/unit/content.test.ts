import { describe, expect, it } from "vitest";
import { PROJECTS } from "@content/projects";
import { MASTERS_COURSES } from "@content/masters";

const LOCALES = ["pt", "en"] as const;

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

describe("projects content", () => {
  it("is not empty", () => {
    expect(PROJECTS.length).toBeGreaterThan(0);
  });

  it("has unique ids", () => {
    const ids = PROJECTS.map((p) => p.id);
    expect(new Set(ids).size, `duplicate id in: ${ids.join(", ")}`).toBe(ids.length);
  });

  for (const project of PROJECTS) {
    describe(`project "${project.id}"`, () => {
      it("has a title and a non-empty stack", () => {
        expect(project.title.trim()).not.toBe("");
        expect(project.stack.length).toBeGreaterThan(0);
        expect(project.stack.every((s) => s.trim() !== "")).toBe(true);
      });

      it("is described in every locale", () => {
        for (const locale of LOCALES) {
          expect(
            project.description[locale]?.trim(),
            `missing "${locale}" description`,
          ).toBeTruthy();
        }
      });

      it("only links to valid https URLs", () => {
        for (const url of [project.repoUrl, project.demoUrl, project.paperUrl]) {
          if (url !== undefined) {
            expect(isHttpsUrl(url), `invalid URL: ${url}`).toBe(true);
          }
        }
      });
    });
  }
});

describe("master's coursework content", () => {
  it("is not empty", () => {
    expect(MASTERS_COURSES.length).toBeGreaterThan(0);
  });

  it("has unique ids", () => {
    const ids = MASTERS_COURSES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const course of MASTERS_COURSES) {
    describe(`course "${course.id}"`, () => {
      it("has a localized title and description", () => {
        for (const locale of LOCALES) {
          expect(course.title[locale]?.trim(), `missing "${locale}" title`).toBeTruthy();
          expect(
            course.description[locale]?.trim(),
            `missing "${locale}" description`,
          ).toBeTruthy();
        }
      });

      it("points at a valid GitHub repository", () => {
        expect(isHttpsUrl(course.repoUrl)).toBe(true);
        expect(course.repoUrl).toContain("github.com/");
      });

      it("has a non-empty stack", () => {
        expect(course.stack.length).toBeGreaterThan(0);
      });
    });
  }
});
