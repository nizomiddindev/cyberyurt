import type { Lesson, LessonTask } from "@/lib/lessons/types";

export type LessonStepKind = "scenario" | "task" | "result";

export interface LessonStep {
  /** 0-based index in the steps array */
  index: number;
  /** 1-based step number used in ?qadam=N */
  qadam: number;
  kind: LessonStepKind;
  id: string;
  title: string;
  task?: LessonTask;
  hasTerminalTask: boolean;
}

export function buildLessonSteps(
  lesson: Lesson,
  labels: { scenarioTitle: string; resultTitle: string },
): LessonStep[] {
  const steps: LessonStep[] = [
    {
      index: 0,
      qadam: 1,
      kind: "scenario",
      id: "senariy",
      title: labels.scenarioTitle,
      hasTerminalTask: false,
    },
  ];

  lesson.tasks.forEach((task, i) => {
    steps.push({
      index: i + 1,
      qadam: i + 2,
      kind: "task",
      id: task.id,
      title: task.title,
      task,
      hasTerminalTask: Boolean(task.terminalTask),
    });
  });

  steps.push({
    index: lesson.tasks.length + 1,
    qadam: lesson.tasks.length + 2,
    kind: "result",
    id: "natija",
    title: labels.resultTitle,
    hasTerminalTask: false,
  });

  return steps;
}

/** Parses 1-based `?qadam=N` into a valid 0-based step index, or null. */
export function parseQadamParam(
  raw: string | null | undefined,
  totalSteps: number,
): number | null {
  if (!raw || !/^\d+$/.test(raw.trim())) return null;
  const num = Number(raw.trim());
  if (!Number.isInteger(num) || num < 1 || num > totalSteps) return null;
  return num - 1;
}

/**
 * First unfinished step when opening a lesson without `?qadam=`:
 * - 0 tasks done -> Senariy (0)
 * - Some tasks done -> first unfinished task (taskIdx + 1)
 * - All tasks done -> Natija (tasks.length + 1)
 */
export function getFirstUnfinishedStepIndex(
  lesson: Lesson,
  completedTaskIds: readonly string[],
): number {
  if (lesson.tasks.length === 0) return 0;
  const doneSet = new Set(completedTaskIds);
  const doneCount = lesson.tasks.filter((t) => doneSet.has(t.id)).length;
  if (doneCount === 0) return 0;

  const firstTodoIdx = lesson.tasks.findIndex((t) => !doneSet.has(t.id));
  if (firstTodoIdx === -1) {
    return lesson.tasks.length + 1;
  }
  return firstTodoIdx + 1;
}

export function resolveStepIndex(
  lesson: Lesson,
  completedTaskIds: readonly string[],
  rawQadam: string | null | undefined,
): number {
  const totalSteps = lesson.tasks.length + 2;
  const parsed = parseQadamParam(rawQadam, totalSteps);
  if (parsed !== null) return parsed;
  return getFirstUnfinishedStepIndex(lesson, completedTaskIds);
}

/** Returns the next lesson in curriculum order, or null if `currentLessonId` is last. */
export function getNextLesson(
  lessons: readonly Lesson[],
  currentLessonId: string,
): Lesson | null {
  const idx = lessons.findIndex((l) => l.id === currentLessonId);
  if (idx === -1 || idx + 1 >= lessons.length) return null;
  return lessons[idx + 1];
}
