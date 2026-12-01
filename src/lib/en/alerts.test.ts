import { describe, expect, it } from "vitest";
import { getShiftBySlug } from "@/lib/tergov/loader";
import { getEnPageMessages } from "@/locales";
import { getEnSocAlerts, parseEnSocAlerts } from "./alerts";
import { getPlatformStats } from "./stats";

describe("English showcase SOC alerts", () => {
  const enAlerts = getEnSocAlerts();
  const sourceShift = getShiftBySlug("maktab-tarmogi");

  it("loads exactly 3 alerts including mkt-01 (false alarm) and mkt-02 (real attack)", () => {
    expect(enAlerts).toHaveLength(3);
    expect(enAlerts.map((a) => a.id).slice(0, 2)).toEqual(["mkt-01", "mkt-02"]);
    expect(enAlerts[0].verdict).toBe("yolgon");
    expect(enAlerts[1].verdict).toBe("hujum");
  });

  it("matches raw logs, clueLines, verdict, severity, time, source, and asset from maktab-tarmogi.yaml", () => {
    expect(sourceShift).not.toBeNull();
    const byId = new Map(sourceShift!.alerts.map((a) => [a.id, a]));

    for (const enAlert of enAlerts) {
      const uzAlert = byId.get(enAlert.id);
      expect(uzAlert, `Missing source alert "${enAlert.id}" in maktab-tarmogi.yaml`).toBeDefined();
      expect(enAlert.logs).toEqual(uzAlert!.logs);
      expect(enAlert.verdict).toBe(uzAlert!.verdict);
      expect(enAlert.clueLines).toEqual(uzAlert!.clueLines);
      expect(enAlert.severity).toBe(uzAlert!.severity);
      expect(enAlert.time).toBe(uzAlert!.time);
      expect(enAlert.source).toBe(uzAlert!.source);
      expect(enAlert.asset).toBe(uzAlert!.asset);

      for (const lineNum of enAlert.clueLines) {
        expect(lineNum).toBeGreaterThanOrEqual(1);
        expect(lineNum).toBeLessThanOrEqual(enAlert.logs.length);
        expect(enAlert.logs[lineNum - 1].trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("rejects invalid YAML definitions strictly", () => {
    expect(() => parseEnSocAlerts("[]")).toThrow();
    expect(() =>
      parseEnSocAlerts(`
- id: bad-01
  title: "Bad"
  severity: yuqori
  time: "08:00"
  source: "SIEM"
  asset: "Host"
  description: "Desc"
  logs: ["a", "b", "c", "d"]
  contextTabs:
    - id: t1
      title: "Tab"
      items:
        - label: "K"
          value: "V"
  verdict: hujum
  clueLines: [9]
  explanation: "Exp"
  takeaway: "Take"
`),
    ).toThrow(/out of range/);
  });

  it("uses plain English without exclamation marks in alert copy", () => {
    for (const alert of enAlerts) {
      const prose = [
        alert.title,
        alert.description,
        alert.explanation,
        alert.takeaway,
        ...alert.contextTabs.flatMap((t) => [
          t.title,
          ...t.items.flatMap((i) => [i.label, i.value]),
        ]),
      ];
      for (const text of prose) {
        expect(text).not.toContain("!");
      }
    }
  });
});

describe("Platform stats for /en", () => {
  it("computes positive real counts from repository loaders", () => {
    const stats = getPlatformStats();
    expect(stats.lessons).toBeGreaterThan(0);
    expect(stats.paths).toBeGreaterThan(0);
    expect(stats.glossaryTerms).toBeGreaterThan(0);
    expect(stats.challenges).toBeGreaterThan(0);
    expect(stats.challengeCategories).toBe(8);
    expect(stats.tergovShifts).toBe(3);
    expect(stats.tergovAlerts).toBe(30);
    expect(stats.tergovCases).toBe(6);
    expect(stats.tergovQuestions).toBeGreaterThanOrEqual(36);
    expect(stats.qopqonMessages).toBeGreaterThan(0);
    expect(stats.shellCommands).toBeGreaterThan(0);
    expect(stats.browserTools).toBeGreaterThan(0);
    expect(stats.badges).toBeGreaterThan(0);
  });
});

describe("English page locale rules", () => {
  function collectStrings(value: unknown, out: string[] = []): string[] {
    if (typeof value === "string") {
      out.push(value);
    } else if (Array.isArray(value)) {
      for (const item of value) collectStrings(item, out);
    } else if (value && typeof value === "object") {
      for (const item of Object.values(value)) collectStrings(item, out);
    }
    return out;
  }

  it("contains no exclamation marks, em-dashes, or owner personal data", () => {
    const en = getEnPageMessages();
    const strings = collectStrings(en);
    for (const text of strings) {
      expect(text).not.toContain("!");
      expect(text).not.toContain("—");
      if (!text.startsWith("https://github.com/")) {
        expect(text.toLowerCase()).not.toContain("nizomiddin");
      }
      expect(text.toLowerCase()).not.toContain("gulistan");
    }
  });

  it("maps every guided-tour labelKey to an English translation", () => {
    const en = getEnPageMessages();
    const translations = en.tour.labelTranslations as Record<string, string>;
    for (const step of en.tour.steps) {
      for (const key of step.labelKeys) {
        expect(translations[key], `Missing translation for "${key}"`).toBeTruthy();
      }
    }
    for (const key of en.tour.glossaryOrder) {
      expect(translations[key], `Missing glossary translation for "${key}"`).toBeTruthy();
    }
  });
});
