import { describe, expect, it } from "vitest";
import { getAllLessons } from "@/lib/lessons/loader";
import {
  GOAL_OPTIONS,
  LEVEL_OPTIONS,
  START_QUESTION_ORDER,
  recommendStart,
} from "@/lib/start/recommend";

describe("Where do I start (/boshlash) recommendation logic", () => {
  it("defines exactly 5 questions", () => {
    expect(START_QUESTION_ORDER).toHaveLength(5);
  });

  it("starts a complete beginner at 0-daraja / fayl-nima", () => {
    expect(
      recommendStart({
        files: "none",
        terminal: "none",
        internet: "none",
        safety: "none",
        goal: "basics",
      }),
    ).toEqual({
      pathId: "0-daraja",
      lessonId: "fayl-nima",
      reasonKey: "startZero",
    });
  });

  it("recommends terminal-bilan-tanishuv when files and internet are known but terminal is new", () => {
    expect(
      recommendStart({
        files: "yes",
        terminal: "none",
        internet: "some",
        safety: "some",
        goal: "defense",
      }),
    ).toEqual({
      pathId: "0-daraja",
      lessonId: "terminal-bilan-tanishuv",
      reasonKey: "terminalFirst",
    });
  });

  it("routes experienced terminal users to their chosen security topic", () => {
    expect(
      recommendStart({
        files: "yes",
        terminal: "yes",
        internet: "yes",
        safety: "yes",
        goal: "crypto",
      }),
    ).toEqual({
      pathId: "kiberxavfsizlik-asoslari",
      lessonId: "kodlash-va-shifrlash",
      reasonKey: "cryptoStart",
    });

    expect(
      recommendStart({
        files: "yes",
        terminal: "yes",
        internet: "yes",
        safety: "yes",
        goal: "forensics",
      }),
    ).toEqual({
      pathId: "kiberxavfsizlik-asoslari",
      lessonId: "fayl-turi",
      reasonKey: "forensicsStart",
    });

    expect(
      recommendStart({
        files: "yes",
        terminal: "yes",
        internet: "yes",
        safety: "yes",
        goal: "defense",
      }),
    ).toEqual({
      pathId: "kiberxavfsizlik-asoslari",
      lessonId: "soc-nima",
      reasonKey: "defenseStart",
    });
  });

  it("always recommends an existing lesson inside its real path for every combination", () => {
    const lessonsById = new Map(getAllLessons().map((lesson) => [lesson.id, lesson]));

    for (const files of LEVEL_OPTIONS) {
      for (const terminal of LEVEL_OPTIONS) {
        for (const internet of LEVEL_OPTIONS) {
          for (const safety of LEVEL_OPTIONS) {
            for (const goal of GOAL_OPTIONS) {
              const rec = recommendStart({ files, terminal, internet, safety, goal });
              const lesson = lessonsById.get(rec.lessonId);
              expect(lesson, `Missing lesson ${rec.lessonId}`).toBeDefined();
              expect(lesson?.pathId).toBe(rec.pathId);
            }
          }
        }
      }
    }
  });
});
