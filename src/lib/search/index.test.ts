import { describe, expect, it } from "vitest";
import { getAllServerChallenges } from "@/lib/ctf/loader";
import { getAllLessons } from "@/lib/lessons/loader";
import { getAllCases, getAllShifts } from "@/lib/tergov/loader";
import { buildPublicSearchIndex, filterSearchItems } from "./index";

describe("Public search index", () => {
  it("indexes lessons, challenges, and glossary terms", () => {
    const index = buildPublicSearchIndex();
    expect(index.some((i) => i.kind === "lesson")).toBe(true);
    expect(index.some((i) => i.kind === "challenge")).toBe(true);
    expect(index.some((i) => i.kind === "term")).toBe(true);
  });

  it("never leaks flags, flag hashes, challenge hints, or lesson answers", () => {
    const index = buildPublicSearchIndex();
    const serialized = JSON.stringify(index);

    expect(serialized).not.toContain("KIBER{");

    for (const challenge of getAllServerChallenges()) {
      expect(serialized).not.toContain(challenge.flagSha256);
      for (const hint of challenge.hints) {
        if (hint.text.length > 20) {
          expect(serialized).not.toContain(hint.text);
        }
      }
    }

    for (const lesson of getAllLessons()) {
      for (const task of lesson.tasks) {
        if (task.question?.explanation && task.question.explanation.length > 25) {
          expect(serialized).not.toContain(task.question.explanation);
        }
      }
    }

    for (const shift of getAllShifts()) {
      expect(index.some((i) => i.href === `/tergov/navbat/${shift.slug}`)).toBe(true);
      for (const alert of shift.alerts) {
        expect(serialized).not.toContain(alert.explanation);
        expect(serialized).not.toContain(alert.timelineNote);
      }
    }

    for (const item of getAllCases()) {
      expect(index.some((i) => i.href === `/tergov/ish/${item.slug}`)).toBe(true);
      expect(serialized).not.toContain(item.report.summary);
      for (const q of item.questions) {
        expect(serialized).not.toContain(q.nudge);
        expect(serialized).not.toContain(q.explain);
        for (const hint of q.hints) {
          expect(serialized).not.toContain(hint);
        }
      }
    }
  });

  it("matches Uzbek queries regardless of apostrophe variant", () => {
    const index = buildPublicSearchIndex();
    const hits = filterSearchItems(index, "fayl");
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.some((h) => h.href === "/darslar/fayl-nima")).toBe(true);
  });
});
