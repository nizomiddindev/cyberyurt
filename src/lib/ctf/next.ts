import type { ServerChallenge } from "@/lib/ctf/types";

/**
 * What to solve after this one: the next unsolved challenge in the same
 * category (easier first), otherwise the easiest unsolved one anywhere.
 */
export function getNextChallenge(
  challenges: readonly Pick<ServerChallenge, "slug" | "title" | "category" | "points">[],
  currentSlug: string,
  solvedSlugs: ReadonlySet<string>,
): { slug: string; title: string } | null {
  const current = challenges.find((c) => c.slug === currentSlug);
  const open = challenges
    .filter((c) => c.slug !== currentSlug && !solvedSlugs.has(c.slug))
    .sort((a, b) => a.points - b.points);
  const sameCategory = open.filter((c) => c.category === current?.category);
  const harder = sameCategory.find((c) => c.points >= (current?.points ?? 0));
  const chosen = harder ?? sameCategory[0] ?? open[0];
  return chosen ? { slug: chosen.slug, title: chosen.title } : null;
}
