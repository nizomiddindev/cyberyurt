import { describe, expect, it } from "vitest";
import { getAllLessons, getLessonById } from "@/lib/lessons/loader";
import {
  buildLessonSteps,
  getFirstUnfinishedStepIndex,
  getNextLesson,
  parseQadamParam,
  resolveStepIndex,
} from "@/lib/lessons/steps";

describe("Lesson step-by-step navigation helpers", () => {
  it("builds Senariy + tasks + Natija steps and flags terminal tasks accurately", () => {
    const lesson = getLessonById("terminal-bilan-tanishuv");
    expect(lesson).not.toBeNull();

    const steps = buildLessonSteps(lesson!, {
      scenarioTitle: "Senariy",
      resultTitle: "Natija",
    });

    expect(steps).toHaveLength(lesson!.tasks.length + 2);
    expect(steps[0]).toMatchObject({ index: 0, qadam: 1, kind: "scenario", hasTerminalTask: false });
    expect(steps[steps.length - 1]).toMatchObject({
      kind: "result",
      hasTerminalTask: false,
    });
    expect(steps.some((s) => s.hasTerminalTask)).toBe(true);
  });

  it("opens at Senariy when fresh, first unfinished task when mid-lesson, and Natija when done", () => {
    const lesson = getLessonById("fayl-nima")!;
    expect(getFirstUnfinishedStepIndex(lesson, [])).toBe(0);
    expect(getFirstUnfinishedStepIndex(lesson, [lesson.tasks[0].id])).toBe(2);
    expect(
      getFirstUnfinishedStepIndex(
        lesson,
        lesson.tasks.map((t) => t.id),
      ),
    ).toBe(lesson.tasks.length + 1);
  });

  it("honors valid ?qadam=N and ignores out-of-range or invalid values", () => {
    const lesson = getLessonById("fayl-nima")!;
    const total = lesson.tasks.length + 2;

    expect(parseQadamParam("2", total)).toBe(1);
    expect(parseQadamParam("0", total)).toBeNull();
    expect(parseQadamParam("99", total)).toBeNull();
    expect(parseQadamParam("abc", total)).toBeNull();

    expect(resolveStepIndex(lesson, [], "2")).toBe(1);
    expect(resolveStepIndex(lesson, [], "99")).toBe(0);
  });

  it("resolves the next lesson in curriculum order", () => {
    const lessons = getAllLessons();
    expect(getNextLesson(lessons, lessons[0].id)?.id).toBe(lessons[1].id);
    expect(getNextLesson(lessons, lessons[lessons.length - 1].id)).toBeNull();
  });
});
