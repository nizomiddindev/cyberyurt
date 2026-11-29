import type { LeaderboardRowView } from "@/components/ui";
import type { LeaderboardEntry } from "@/lib/gamification/queries";
import { getRankTitle } from "@/lib/gamification/titles";
import { getMessages } from "@/locales";

/** Ranking rows ready to draw: adds the Uzbek rank title for each level. */
export function toLeaderboardRows(entries: LeaderboardEntry[]): LeaderboardRowView[] {
  const titles = getMessages().profile.titles;
  return entries.map((entry) => ({ ...entry, title: titles[getRankTitle(entry.level)] }));
}
