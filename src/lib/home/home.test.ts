import { describe, expect, it } from "vitest";
import { getChallengeSummaries } from "@/lib/ctf/summaries";
import { CTF_CATEGORIES } from "@/lib/ctf/types";
import { resolveCommandBarNavigation } from "@/lib/home/command-bar";
import {
  getContinueTarget,
  getCurrentPathProgress,
  getDashboardContinueTarget,
  getRecommendedChallenges,
} from "@/lib/home/continue";
import { getAllLessons, getLessonHierarchy } from "@/lib/lessons/loader";

describe("Home command bar navigation", () => {
  it("navigates to every CTF category with cd <category>", () => {
    for (const category of CTF_CATEGORIES) {
      expect(resolveCommandBarNavigation(`cd ${category.toLowerCase()}`)).toEqual(
        {
          kind: "navigate",
          href: `/mashq?kategoriya=${encodeURIComponent(category)}`,
        },
      );
    }
  });

  it("supports section shortcuts, ls, and rejects unknown commands", () => {
    expect(resolveCommandBarNavigation("cd darslar")).toEqual({
      kind: "navigate",
      href: "/darslar",
    });
    expect(resolveCommandBarNavigation("cd terminal")).toEqual({
      kind: "navigate",
      href: "/terminal",
    });
    expect(resolveCommandBarNavigation("ls")?.kind).toBe("list");
    expect(resolveCommandBarNavigation("cd nomalum")).toEqual({
      kind: "error",
      target: "nomalum",
    });
    expect(resolveCommandBarNavigation("   ")).toBeNull();
  });
});

describe("getContinueTarget & dashboard selectors", () => {
  it("returns first lesson for new users, in-progress lesson first, then next unfinished", () => {
    const lessons = getAllLessons();
    expect(lessons.length).toBeGreaterThanOrEqual(2);

    const fresh = getContinueTarget(lessons, {});
    expect(fresh?.lessonId).toBe(lessons[0].id);
    expect(fresh?.nextTaskTitle).toBe(lessons[0].tasks[0].title);
    expect(fresh?.allDone).toBe(false);

    const midSecond = getContinueTarget(lessons, {
      [lessons[1].id]: [lessons[1].tasks[0].id],
    });
    expect(midSecond?.lessonId).toBe(lessons[1].id);
    expect(midSecond?.nextTaskTitle).toBe(lessons[1].tasks[1]?.title ?? null);

    const firstDone = getContinueTarget(lessons, {
      [lessons[0].id]: lessons[0].tasks.map((t) => t.id),
    });
    expect(firstDone?.lessonId).toBe(lessons[1].id);
  });

  it("offers the next unsolved challenge once all lessons are finished", () => {
    const lessons = getAllLessons();
    const challenges = getChallengeSummaries({}, null);
    const allDoneMap: Record<string, string[]> = {};
    for (const lesson of lessons) {
      allDoneMap[lesson.id] = lesson.tasks.map((t) => t.id);
    }

    const target = getDashboardContinueTarget(lessons, allDoneMap, challenges);
    expect(target?.kind).toBe("challenge");
    if (target?.kind === "challenge") {
      expect(target.difficulty).toBe("easy");
      expect(target.href).toBe(`/mashq/${target.slug}`);
    }
  });

  it("computes current path progress and picks 3 varied recommended challenges", () => {
    const paths = getLessonHierarchy();
    const progress = getCurrentPathProgress(paths, {});
    expect(progress?.id).toBe(paths[0].id);
    expect(progress?.doneLessons).toBe(0);
    expect(progress?.totalLessons).toBeGreaterThan(0);

    const challenges = getChallengeSummaries({}, null);
    const dailySlug = challenges[0].slug;
    const rec = getRecommendedChallenges(challenges, dailySlug, 3);
    expect(rec).toHaveLength(3);
    expect(rec.every((c) => c.slug !== dailySlug)).toBe(true);
    expect(new Set(rec.map((c) => c.category)).size).toBe(3);
  });
});
