import { describe, expect, it } from "vitest";
import { formatDay, formatDayWithYear } from "@/lib/time/today";
import { formatMessage, getMessages, isLocale } from "@/locales";

/** Every path to a leaf string, e.g. "nav.home" or "home.why.0.q". */
function leafPaths(value: unknown, prefix = ""): string[] {
  if (typeof value === "string") return [prefix];
  if (Array.isArray(value)) return value.flatMap((v, i) => leafPaths(v, `${prefix}${i}.`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => leafPaths(v, `${prefix}${k}.`));
  }
  return [prefix];
}

describe("interface languages", () => {
  it("en.json has exactly the same keys as uz.json", () => {
    expect(leafPaths(getMessages("en")).sort()).toEqual(leafPaths(getMessages("uz")).sort());
  });

  it("has no empty English strings and no leftover Uzbek o‘/g‘", () => {
    const walk = (v: unknown): string[] =>
      typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(walk) : [];
    // language.switchLabel is Uzbek on purpose (it tells you how to go back).
    const { language, ...rest } = getMessages("en");
    void language;
    for (const text of walk(rest)) {
      expect(text.trim().length).toBeGreaterThan(0);
      expect(text, text).not.toMatch(/[oOgG]‘/);
    }
  });

  it("defaults to Uzbek and only accepts known languages", () => {
    expect(getMessages()).toBe(getMessages("uz"));
    expect(isLocale("en")).toBe(true);
    expect(isLocale("ru")).toBe(false);
  });

  it("fills placeholders and formats dates per language", () => {
    expect(formatMessage(getMessages("en").lessons.taskNumber, { n: 2 })).toBe("Task 2");
    expect(formatMessage(getMessages("uz").lessons.taskNumber, { n: 2 })).toBe("2-vazifa");
    expect(formatDay("2026-11-29")).toBe("29-noyabr");
    expect(formatDayWithYear("2026-11-29")).toBe("2026-yil 29-noyabr");
    expect(formatDay("2026-11-29", getMessages("en"))).toBe("29 November");
    expect(formatDayWithYear("2026-11-29", getMessages("en"))).toBe("29 November 2026");
  });
});
