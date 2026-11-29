/** Rank titles by level (names are in uz.json -> profile.titles). */
export const RANK_TITLES = [
  { id: "yangi", minLevel: 1 },
  { id: "izquvar", minLevel: 3 },
  { id: "tahlilchi", minLevel: 6 },
  { id: "himoyachi", minLevel: 10 },
  { id: "usta", minLevel: 15 },
  { id: "afsona", minLevel: 22 },
] as const;

export type RankTitleId = (typeof RANK_TITLES)[number]["id"];

export function getRankTitle(level: number): RankTitleId {
  let current: RankTitleId = RANK_TITLES[0].id;
  for (const title of RANK_TITLES) {
    if (level >= title.minLevel) current = title.id;
  }
  return current;
}
