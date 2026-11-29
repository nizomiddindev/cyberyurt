import type { CtfDifficulty, PublicChallengeSummary } from "@/lib/ctf/types";

const DIFFICULTY_RANK: Record<CtfDifficulty, number> = {
  easy: 0,
  medium: 1,
  hard: 2,
};

function compareByDifficultyAndPoints(
  a: PublicChallengeSummary,
  b: PublicChallengeSummary,
): number {
  const diff = DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty];
  if (diff !== 0) return diff;
  if (a.points !== b.points) return a.points - b.points;
  return a.slug.localeCompare(b.slug);
}

export interface ForYouSelection {
  challenge: PublicChallengeSummary;
  reason: "lesson" | "daily";
}

/**
 * Picks the hero "Siz uchun" challenge on /mashq:
 * easiest unsolved challenge related to finished lessons, otherwise the daily one.
 */
export function pickForYouChallenge({
  challenges,
  relatedSlugs,
  dailySlug,
}: {
  challenges: readonly PublicChallengeSummary[];
  relatedSlugs: readonly string[];
  dailySlug: string | null;
}): ForYouSelection | null {
  if (challenges.length === 0) return null;

  if (relatedSlugs.length > 0) {
    const relatedSet = new Set(relatedSlugs);
    const candidates = challenges
      .filter((c) => !c.solved && relatedSet.has(c.slug))
      .sort(compareByDifficultyAndPoints);
    if (candidates[0]) {
      return { challenge: candidates[0], reason: "lesson" };
    }
  }

  const daily =
    (dailySlug ? challenges.find((c) => c.slug === dailySlug) : undefined) ??
    challenges[0];

  return { challenge: daily, reason: "daily" };
}

export interface GuidedChallengeItem {
  challenge: PublicChallengeSummary;
  lessonId: string;
  lessonTitle: string;
}

/** "Yordam bilan" shelf: easy challenges paired with their helping lesson from paths.yaml. */
export function getGuidedChallenges(
  challenges: readonly PublicChallengeSummary[],
  helpingLessons: ReadonlyMap<string, { id: string; title: string }>,
  limit = 6,
): GuidedChallengeItem[] {
  const easyWithLesson = challenges
    .filter((c) => c.difficulty === "easy" && helpingLessons.has(c.slug))
    .sort((a, b) => {
      if (a.solved !== b.solved) return a.solved ? 1 : -1;
      return compareByDifficultyAndPoints(a, b);
    });

  return easyWithLesson.slice(0, limit).map((challenge) => {
    const lesson = helpingLessons.get(challenge.slug)!;
    return {
      challenge,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
    };
  });
}

/** "O‘zingni sina" shelf: medium and hard challenges (unsolved first, varied categories). */
export function getTestYourselfChallenges(
  challenges: readonly PublicChallengeSummary[],
  limit = 6,
): PublicChallengeSummary[] {
  const pool = challenges
    .filter((c) => c.difficulty === "medium" || c.difficulty === "hard")
    .sort((a, b) => {
      if (a.solved !== b.solved) return a.solved ? 1 : -1;
      return compareByDifficultyAndPoints(a, b);
    });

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
    const slugs = new Set(picked.map((c) => c.slug));
    for (const item of pool) {
      if (picked.length >= limit) break;
      if (!slugs.has(item.slug)) {
        picked.push(item);
        slugs.add(item.slug);
      }
    }
  }

  return picked;
}
