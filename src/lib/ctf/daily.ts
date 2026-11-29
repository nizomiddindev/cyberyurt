import { dayNumber } from "@/lib/gamification/activity";

/** Small stable hash, only used to shuffle the daily order. */
function fnv1a(text: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash;
}

/**
 * Challenge of the day: everyone gets the same one, it changes at midnight in
 * Tashkent, and nothing repeats until every challenge has had its day.
 */
export function getDailySlug(slugs: readonly string[], day: string): string | null {
  if (slugs.length === 0) return null;
  const order = [...slugs].sort((a, b) => fnv1a(a) - fnv1a(b) || a.localeCompare(b));
  const index = ((dayNumber(day) % order.length) + order.length) % order.length;
  return order[index];
}
