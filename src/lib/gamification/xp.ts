import type { CtfCategory, ServerChallenge } from "@/lib/ctf/types";

export const XP_PER_LEVEL = 200;

export function calculateLevel(xp: number): number {
  const safeXp = Math.max(0, Math.floor(xp));
  return Math.floor(safeXp / XP_PER_LEVEL) + 1;
}

export interface LevelProgress {
  level: number;
  xp: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
}

export function getLevelProgress(xp: number): LevelProgress {
  const safeXp = Math.max(0, Math.floor(xp));
  const level = calculateLevel(safeXp);
  const xpIntoLevel = safeXp % XP_PER_LEVEL;
  return {
    level,
    xp: safeXp,
    xpIntoLevel,
    xpForNextLevel: XP_PER_LEVEL,
  };
}

/** Every badge, in the order it is shown. Names and goals are in uz.json. */
export const BADGE_IDS = [
  "first-flag",
  "five-solves",
  "ten-solves",
  "crypto-starter",
  "forensics-starter",
  "web-starter",
  "linux-starter",
  "osint-starter",
  "network-starter",
  "reverse-starter",
  "phishing-starter",
  "hard-solver",
  "all-rounder",
] as const;

export type BadgeId = (typeof BADGE_IDS)[number];

export function computeCategoryStats(
  solvedSlugs: readonly string[],
  challenges: readonly Pick<ServerChallenge, "slug" | "category">[],
): Record<CtfCategory, number> {
  const counts: Record<CtfCategory, number> = {
    Kriptografiya: 0,
    Forensika: 0,
    Veb: 0,
    Linux: 0,
    OSINT: 0,
    Tarmoq: 0,
    Reverse: 0,
    Fishing: 0,
  };

  const slugToCategory = new Map<string, CtfCategory>();
  for (const ch of challenges) {
    slugToCategory.set(ch.slug, ch.category);
  }

  const uniqueSlugs = new Set(solvedSlugs);
  for (const slug of uniqueSlugs) {
    const category = slugToCategory.get(slug);
    if (category) {
      counts[category]++;
    }
  }

  return counts;
}

export function computeBadges(
  solvedSlugs: readonly string[],
  challenges: readonly Pick<ServerChallenge, "slug" | "category" | "difficulty">[],
): BadgeId[] {
  const solved = new Set(solvedSlugs);
  const stats = computeCategoryStats(solvedSlugs, challenges);

  const earned: Record<BadgeId, boolean> = {
    "first-flag": solved.size >= 1,
    "five-solves": solved.size >= 5,
    "ten-solves": solved.size >= 10,
    "crypto-starter": stats.Kriptografiya >= 1,
    "forensics-starter": stats.Forensika >= 1,
    "web-starter": stats.Veb >= 1,
    "linux-starter": stats.Linux >= 1,
    "osint-starter": stats.OSINT >= 1,
    "network-starter": stats.Tarmoq >= 1,
    "reverse-starter": stats.Reverse >= 1,
    "phishing-starter": stats.Fishing >= 1,
    "hard-solver": challenges.some((c) => c.difficulty === "hard" && solved.has(c.slug)),
    "all-rounder": Object.values(stats).every((count) => count >= 1),
  };

  return BADGE_IDS.filter((id) => earned[id]);
}
