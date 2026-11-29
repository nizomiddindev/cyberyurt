import type { Lesson } from "@/lib/lessons/types";

export interface RecapQuestionItem {
  id: string;
  lessonId: string;
  lessonTitle: string;
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic Fisher-Yates shuffle for a given seed. */
export function shuffleList<T>(items: readonly T[], seed: number): T[] {
  const result = [...items];
  let state = (seed >>> 0) || 1;
  for (let i = result.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }
  return result;
}

/**
 * Picks up to `maxCount` (default 6) existing multiple-choice questions across
 * a module's lessons, spreading evenly across lessons and shuffling options.
 */
export function buildModuleRecapQuestions(
  lessons: readonly Lesson[],
  maxCount = 6,
  seed = 1,
): RecapQuestionItem[] {
  const buckets: RecapQuestionItem[][] = lessons.map((lesson) =>
    lesson.tasks
      .filter(
        (task) =>
          task.question &&
          Array.isArray(task.question.options) &&
          task.question.options.length > 0,
      )
      .map((task) => {
        const q = task.question!;
        const qId = `${lesson.id}:${task.id}`;
        const optionSeed = hashString(`${qId}:${seed}`);
        return {
          id: qId,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          prompt: q.prompt,
          options: shuffleList(q.options!, optionSeed),
          answer: q.answer,
          explanation: q.explanation,
        };
      }),
  );

  const selected: RecapQuestionItem[] = [];
  let cursor = 0;
  let added = true;

  while (selected.length < maxCount && added) {
    added = false;
    for (const bucket of buckets) {
      if (selected.length >= maxCount) break;
      if (cursor < bucket.length) {
        selected.push(bucket[cursor]);
        added = true;
      }
    }
    cursor += 1;
  }

  return selected;
}
