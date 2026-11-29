import { describe, expect, it } from "vitest";
import { getAllLessons, getLessonHierarchy } from "@/lib/lessons/loader";
import {
  estimateLessonMinutes,
  getHelpingLessonForChallenge,
  loadPathsConfig,
  validatePathsConfig,
} from "@/lib/lessons/paths";
import { buildModuleRecapQuestions, shuffleList } from "@/lib/lessons/recap";

describe("content/paths.yaml loader and validation", () => {
  it("estimates minutes as 3 per task rounded to nearest 5", () => {
    expect(estimateLessonMinutes(1)).toBe(5);
    expect(estimateLessonMinutes(2)).toBe(5);
    expect(estimateLessonMinutes(3)).toBe(10);
    expect(estimateLessonMinutes(4)).toBe(10);
    expect(estimateLessonMinutes(5)).toBe(15);
    expect(estimateLessonMinutes(6)).toBe(20);
  });

  it("passes full validation: every lesson/path/module covered, every challenge slug exists", () => {
    expect(validatePathsConfig()).toEqual([]);
  });

  it("covers every lesson in content/lessons/ and resolves helping lessons for challenges", () => {
    const config = loadPathsConfig();
    const lessons = getAllLessons();
    expect(Object.keys(config.lessons).sort()).toEqual(
      lessons.map((l) => l.id).sort(),
    );

    const helper = getHelpingLessonForChallenge("salom-base64");
    expect(helper?.id).toBe("kodlash-va-shifrlash");
  });
});

describe("module recap question builder", () => {
  it("builds 1..6 questions for every module and preserves answer inside shuffled options", () => {
    for (const pathGroup of getLessonHierarchy()) {
      for (const mod of pathGroup.modules) {
        const questions = buildModuleRecapQuestions(mod.lessons, 6, 42);
        expect(questions.length).toBeGreaterThan(0);
        expect(questions.length).toBeLessThanOrEqual(6);
        for (const q of questions) {
          expect(q.options).toContain(q.answer);
          expect(q.explanation.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("spreads questions across lessons in multi-lesson modules", () => {
    const zeroPath = getLessonHierarchy().find((p) => p.id === "0-daraja");
    const safetyMod = zeroPath?.modules.find((m) => m.id === "shaxsiy-xavfsizlik");
    expect(safetyMod).toBeDefined();
    const questions = buildModuleRecapQuestions(safetyMod!.lessons, 6, 1);
    expect(questions).toHaveLength(6);
    const uniqueLessons = new Set(questions.map((q) => q.lessonId));
    expect(uniqueLessons.size).toBe(safetyMod!.lessons.length);
  });

  it("shuffles deterministically for a seed without losing items", () => {
    const list = ["A", "B", "C", "D"];
    const s1 = shuffleList(list, 7);
    const s2 = shuffleList(list, 7);
    expect(s1).toEqual(s2);
    expect([...s1].sort()).toEqual(list);
  });
});
