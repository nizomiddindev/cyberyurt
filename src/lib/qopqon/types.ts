export const QOPQON_KINDS = ["sms", "chat", "email", "site"] as const;
export type QopqonKind = (typeof QOPQON_KINDS)[number];
export type QopqonVerdict = "xavfli" | "xavfsiz";

/** A piece of a message; pieces with a clue are explained after the answer. */
export interface QopqonPart {
  text: string;
  clue?: string;
}

export interface QopqonCase {
  id: string;
  kind: QopqonKind;
  verdict: QopqonVerdict;
  context: string;
  from: string;
  fromClue?: string;
  address?: string;
  addressClue?: string;
  subject?: string;
  subjectClue?: string;
  body: QopqonPart[];
  explain: string;
}

/** All clues of a case in reading order. */
export function caseClues(item: QopqonCase): { text: string; clue: string }[] {
  const parts: QopqonPart[] = [
    { text: item.from, clue: item.fromClue },
    { text: item.address ?? "", clue: item.addressClue },
    { text: item.subject ?? "", clue: item.subjectClue },
    ...item.body,
  ];
  return parts.flatMap((part) =>
    part.clue ? [{ text: part.text.trim().replace(/^[.\s]+/, ""), clue: part.clue }] : [],
  );
}

/** Pseudo-random but repeatable order (same seed, same order). */
export function shuffled<T>(items: readonly T[], seed: number): T[] {
  const result = [...items];
  let state = seed >>> 0 || 1;
  for (let i = result.length - 1; i > 0; i--) {
    // xorshift32
    state ^= state << 13;
    state >>>= 0;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    const j = state % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** One game: `size` cases with at least `minSafe` safe ones, so "always dangerous" does not win. */
export function pickRound(
  cases: readonly QopqonCase[],
  seed: number,
  size: number,
  minSafe: number,
): QopqonCase[] {
  const mixed = shuffled(cases, seed);
  const safe = mixed.filter((c) => c.verdict === "xavfsiz").slice(0, minSafe);
  const rest = mixed.filter((c) => !safe.includes(c)).slice(0, Math.max(0, size - safe.length));
  return shuffled([...safe, ...rest], seed ^ 0x5bd1e995);
}
