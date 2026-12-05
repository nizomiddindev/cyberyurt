import { getAllServerChallenges } from "@/lib/ctf/loader";
import type { ChallengeStats } from "@/lib/ctf/stats";
import type { PublicChallengeSummary } from "@/lib/ctf/types";
import { DEFAULT_LOCALE, type Locale } from "@/locales";

/** Challenge list safe for the browser: no flags, no hints, no descriptions. */
export function getChallengeSummaries(
  solves: Record<string, number>,
  stats: ChallengeStats | null,
  locale: Locale = DEFAULT_LOCALE,
): PublicChallengeSummary[] {
  return getAllServerChallenges(locale).map((c) => ({
    slug: c.slug,
    title: c.title,
    category: c.category,
    difficulty: c.difficulty,
    points: c.points,
    solved: Object.prototype.hasOwnProperty.call(solves, c.slug),
    solvesCount: stats ? (stats[c.slug]?.solvesCount ?? 0) : null,
    firstSolver: stats?.[c.slug]?.firstSolver ?? null,
  }));
}
