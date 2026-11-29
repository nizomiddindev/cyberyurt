import { describe, expect, it } from "vitest";
import { getQopqonCases, parseQopqonCases } from "@/lib/qopqon/loader";
import { caseClues, pickRound, shuffled } from "@/lib/qopqon/types";

const cases = getQopqonCases();

describe("Qopqon cases", () => {
  it("load, with both kinds of answers and clues to learn from", () => {
    expect(cases.length).toBeGreaterThanOrEqual(10);
    expect(cases.filter((c) => c.verdict === "xavfsiz").length).toBeGreaterThanOrEqual(3);
    for (const item of cases) {
      expect(caseClues(item).length, item.id).toBeGreaterThanOrEqual(2);
      if (item.kind === "email") {
        expect(item.subject, item.id).toBeTruthy();
        expect(item.address, item.id).toContain("@");
      }
      if (item.kind === "site") expect(item.address, item.id).toMatch(/^https?:\/\//);
    }
  });

  it("only use made-up .example addresses", () => {
    const text = JSON.stringify(cases);
    const domains = text.match(/[a-z0-9-]+\.(?:com|uz|ru|net|org|io|me|app|example)\b/g) ?? [];
    expect(domains.length).toBeGreaterThan(0);
    expect(domains.filter((d) => !d.endsWith(".example"))).toEqual([]);
  });

  it("use the right apostrophe in o‘ and g‘", () => {
    expect(JSON.stringify(cases)).not.toMatch(/[oOgG]'/);
  });
});

describe("Qopqon rounds", () => {
  it("are repeatable, have no duplicates and always include safe messages", () => {
    for (let seed = 1; seed <= 50; seed++) {
      const round = pickRound(cases, seed, 8, 3);
      expect(round).toHaveLength(8);
      expect(new Set(round.map((c) => c.id)).size).toBe(8);
      expect(round.filter((c) => c.verdict === "xavfsiz").length).toBeGreaterThanOrEqual(3);
      expect(round.some((c) => c.verdict === "xavfli")).toBe(true);
      expect(pickRound(cases, seed, 8, 3).map((c) => c.id)).toEqual(round.map((c) => c.id));
    }
  });

  it("differ between seeds", () => {
    const orders = new Set(
      Array.from({ length: 20 }, (_, i) => shuffled(cases, i + 1).map((c) => c.id).join()),
    );
    expect(orders.size).toBeGreaterThan(15);
  });

  it("report broken content clearly", () => {
    expect(() => parseQopqonCases("- id: a\n  kind: fax")).toThrow(/unknown kind/);
    expect(() =>
      parseQopqonCases("- id: a\n  kind: sms\n  verdict: balki"),
    ).toThrow(/verdict/);
  });
});
