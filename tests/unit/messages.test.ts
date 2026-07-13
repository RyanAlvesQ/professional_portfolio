import { describe, expect, it } from "vitest";
import pt from "../../messages/pt.json";
import en from "../../messages/en.json";

type Json = { [key: string]: string | Json };

/** Flattens a nested message object into dot-notation keys. */
function flatten(obj: Json, prefix = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") {
      out[path] = value;
    } else {
      Object.assign(out, flatten(value, path));
    }
  }
  return out;
}

/** Extracts ICU placeholders like `{project}` from a message. */
function placeholders(message: string): string[] {
  return [...message.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
}

const ptFlat = flatten(pt as Json);
const enFlat = flatten(en as Json);

describe("messages", () => {
  it("has full key parity between pt and en", () => {
    const ptKeys = Object.keys(ptFlat).sort();
    const enKeys = Object.keys(enFlat).sort();

    const onlyInPt = ptKeys.filter((k) => !enKeys.includes(k));
    const onlyInEn = enKeys.filter((k) => !ptKeys.includes(k));

    expect(onlyInPt, `keys missing from en.json: ${onlyInPt.join(", ")}`).toEqual([]);
    expect(onlyInEn, `keys missing from pt.json: ${onlyInEn.join(", ")}`).toEqual([]);
  });

  it("has no empty values", () => {
    for (const [locale, flat] of [
      ["pt", ptFlat],
      ["en", enFlat],
    ] as const) {
      for (const [key, value] of Object.entries(flat)) {
        expect(value.trim(), `${locale}.json → "${key}" is empty`).not.toBe("");
      }
    }
  });

  it("uses the same ICU placeholders in both locales", () => {
    for (const key of Object.keys(ptFlat)) {
      expect(
        placeholders(enFlat[key]),
        `placeholder mismatch on "${key}"`,
      ).toEqual(placeholders(ptFlat[key]));
    }
  });

  it("has no leftover scaffold placeholders", () => {
    for (const [locale, flat] of [
      ["pt", ptFlat],
      ["en", enFlat],
    ] as const) {
      for (const [key, value] of Object.entries(flat)) {
        expect(value, `${locale}.json → "${key}" still has a placeholder`).not.toMatch(
          /SEU_NOME|seu-email|seu-usuario/i,
        );
      }
    }
  });
});
