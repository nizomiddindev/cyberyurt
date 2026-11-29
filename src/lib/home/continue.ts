import type { CtfDifficulty, PublicChallengeSummary } from "@/lib/ctf/types";
import type { Lesson, LessonPathGroup } from "@/lib/lessons/types";

export interface ContinueTarget {
  lessonId: string;
  pathId: string;
  title: string;
  nextTaskTitle: string | null;
  completedTasks: number;
  totalTasks: number;
  allDone: boolean;
  href: string;
}

export type DashboardContinueTarget =
  | {
      kind: "lesson";
      lessonId: string;
      pathId: string;
      title: string;
      nextTaskTitle: string | null;
      completedTasks: number;
      totalTasks: number;
      href: string;
    }
  | {
      kind: "challenge";
      slug: string;
      title: string;
      category: string;
      difficulty: CtfDifficulty;
      points: number;
      href: string;
    };

export interface CurrentPathProgress {
  id: string;
  title: string;
  doneLessons: number;
  totalLessons: number;
  href: string;
}

const DIFFICULTY_RANK: Record<CtfDifficulty, number> = {
  easy: 0,
  medium: 1,
  hard: 2,
};

function sortByEasiest(challenges: readonly PublicChallengeSummary[]): PublicChallengeSummary[] {
  return [...challenges].sort((a, b) => {
    const diff = DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty];
    if (diff !== 0) return diff;
    if (a.points !== b.points) return a.points - b.points;
    return a.slug.localeCompare(b.slug);
  });
}

function getNextTaskTitle(lesson: Lesson, completedTaskIds: readonly string[]): string | null {
  const doneSet = new Set(completedTaskIds);
  const nextTask = lesson.tasks.find((task) => !doneSet.has(task.id));
  return nextTask ? nextTask.title : null;
}

export function getContinueTarget(
  lessons: Lesson[],
  progressMap: Record<string, string[]>,
): ContinueTarget | null {
  if (lessons.length === 0) return null;

  const stats = lessons.map((lesson) => {
    const doneIds = progressMap[lesson.id] ?? [];
    return {
      lesson,
      doneIds,
      completedTasks: doneIds.length,
      totalTasks: lesson.tasks.length,
    };
  });

  // 1. Prefer a lesson already started but not yet finished
  const inProgress = stats.find(
    (item) => item.completedTasks > 0 && item.completedTasks < item.totalTasks,
  );
  // 2. Otherwise pick the first unfinished lesson
  const nextUnfinished = stats.find(
    (item) => item.completedTasks < item.totalTasks,
  );
  const chosen = inProgress ?? nextUnfinished;
  const allDone = !chosen;
  const target = chosen ?? stats[0];

  return {
    lessonId: target.lesson.id,
    pathId: target.lesson.pathId,
    title: target.lesson.title,
    nextTaskTitle: getNextTaskTitle(target.lesson, target.doneIds),
    completedTasks: target.completedTasks,
    totalTasks: target.totalTasks,
    allDone,
    href: `/darslar/${target.lesson.id}`,
  };
}

/**
 * Signed-in dashboard primary target: next unfinished lesson (with next task
 * title), or the easiest unsolved challenge once every lesson is done.
 */
export function getDashboardContinueTarget(
  lessons: Lesson[],
  progressMap: Record<string, string[]>,
  challenges: readonly PublicChallengeSummary[],
): DashboardContinueTarget | null {
  const lessonTarget = getContinueTarget(lessons, progressMap);
  if (lessonTarget && !lessonTarget.allDone) {
    return {
      kind: "lesson",
      lessonId: lessonTarget.lessonId,
      pathId: lessonTarget.pathId,
      title: lessonTarget.title,
      nextTaskTitle: lessonTarget.nextTaskTitle,
      completedTasks: lessonTarget.completedTasks,
      totalTasks: lessonTarget.totalTasks,
      href: lessonTarget.href,
    };
  }

  const unsolved = sortByEasiest(challenges.filter((c) => !c.solved));
  const nextChallenge = unsolved[0];
  if (!nextChallenge) return null;

  return {
    kind: "challenge",
    slug: nextChallenge.slug,
    title: nextChallenge.title,
    category: nextChallenge.category,
    difficulty: nextChallenge.difficulty,
    points: nextChallenge.points,
    href: `/mashq/${nextChallenge.slug}`,
  };
}

/** Progress for the path containing the next unfinished lesson (or the last path when done). */
export function getCurrentPathProgress(
  paths: readonly LessonPathGroup[],
  progressMap: Record<string, string[]>,
): CurrentPathProgress | null {
  if (paths.length === 0) return null;

  const computed = paths.map((path) => {
    const pathLessons = path.modules.flatMap((m) => m.lessons);
    const doneLessons = pathLessons.filter(
      (lesson) =>
        lesson.tasks.length > 0 &&
        (progressMap[lesson.id]?.length ?? 0) >= lesson.tasks.length,
    ).length;
    return {
      id: path.id,
      title: path.title,
      doneLessons,
      totalLessons: pathLessons.length,
      href: `/darslar/yol/${path.id}`,
    };
  });

  return (
    computed.find((p) => p.doneLessons < p.totalLessons) ??
    computed[computed.length - 1]
  );
}

/** Up to `limit` unsolved challenges (easiest first, varied categories, skipping daily if possible). */
export function getRecommendedChallenges(
  challenges: readonly PublicChallengeSummary[],
  excludeSlug?: string | null,
  limit = 3,
): PublicChallengeSummary[] {
  const unsolved = sortByEasiest(challenges.filter((c) => !c.solved));
  if (unsolved.length === 0) return [];

  const pool =
    excludeSlug && unsolved.length > limit
      ? unsolved.filter((c) => c.slug !== excludeSlug)
      : unsolved;

  const picked: PublicChallengeSummary[] = [];
  const usedCategories = new Set<string>();

  for (const item of pool) {
    if (picked.length >= limit) break;
    if (!usedCategories.has(item.category)) {
      picked.push(item);
      usedCategories.add(item.category);
    }
  }

  if (picked.length < limit) {
    const pickedSlugs = new Set(picked.map((c) => c.slug));
    for (const item of pool) {
      if (picked.length >= limit) break;
      if (!pickedSlugs.has(item.slug)) {
        picked.push(item);
        pickedSlugs.add(item.slug);
      }
    }
  }

  return picked;
}
