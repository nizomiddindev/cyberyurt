import type { LeaderboardRowView } from "@/components/ui";
import type { LeaderboardEntry } from "@/lib/gamification/queries";
import { getRankTitle } from "@/lib/gamification/titles";
import { getMessages, type Messages } from "@/locales";

/** Ranking rows ready to draw: adds the Uzbek rank title for each level. */
export function toLeaderboardRows(
  entries: LeaderboardEntry[],
  messages: Messages = getMessages(),
): LeaderboardRowView[] {
  const titles = messages.profile.titles;
  return entries.map((entry) => ({ ...entry, title: titles[getRankTitle(entry.level)] }));
}

export interface SelfRankSummary {
  rank: number;
  /** XP needed to catch the next place above; null when already #1. */
  xpToNext: number | null;
}

/** Finds the signed-in student's rank and XP gap to the person right above them. */
export function getSelfRankSummary(
  rows: readonly Pick<LeaderboardRowView, "rank" | "username" | "xp">[],
  selfUsername?: string,
): SelfRankSummary | null {
  if (!selfUsername) return null;
  const idx = rows.findIndex((r) => r.username === selfUsername);
  if (idx === -1) return null;

  const self = rows[idx];
  if (idx === 0 || self.rank <= 1) {
    return { rank: self.rank, xpToNext: null };
  }

  const above = rows[idx - 1];
  const gap = Math.max(1, above.xp - self.xp);
  return { rank: self.rank, xpToNext: gap };
}
