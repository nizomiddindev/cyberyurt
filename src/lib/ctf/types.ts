export const CTF_CATEGORIES = [
  "Kriptografiya",
  "Forensika",
  "Veb",
  "Linux",
  "OSINT",
  "Tarmoq",
  "Reverse",
  "Fishing",
] as const;

export type CtfCategory = (typeof CTF_CATEGORIES)[number];

export type CtfDifficulty = "easy" | "medium" | "hard";

export interface ChallengeHint {
  id: string;
  cost: number;
  text: string;
}

/** Shown only after the student solved the challenge. */
export interface ChallengeTakeaway {
  /** Which technique was used and why it worked. */
  what: string;
  /** Where it is met in real life. */
  life: string;
  /** How people protect themselves. */
  defend: string;
}

export interface ServerChallenge {
  slug: string;
  categoryFolder: string;
  title: string;
  category: CtfCategory;
  difficulty: CtfDifficulty;
  points: number;
  description: string;
  flagSha256: string;
  hints: ChallengeHint[];
  files: string[];
  takeaway: ChallengeTakeaway | null;
}

export interface PublicChallengeHint {
  id: string;
  cost: number;
  unlocked: boolean;
  text: string | null;
}

export interface PublicChallengeSummary {
  slug: string;
  title: string;
  category: CtfCategory;
  difficulty: CtfDifficulty;
  points: number;
  solved: boolean;
  /** How many students solved it (null when statistics are not available). */
  solvesCount: number | null;
  /** Username of the first student who solved it. */
  firstSolver: string | null;
}

export interface PublicChallengeDetail extends PublicChallengeSummary {
  description: string;
  files: string[];
  hints: PublicChallengeHint[];
  pointsAwarded: number | null;
  /** null until solved. */
  takeaway: ChallengeTakeaway | null;
}
