import { getAllServerChallenges } from "@/lib/ctf/loader";
import { getAllGlossaryEntries, getAllLessons } from "@/lib/lessons/loader";
import { getLessonMeta } from "@/lib/lessons/paths";
import { getAllCases, getAllShifts } from "@/lib/tergov/loader";
import { DEFAULT_LOCALE, type Locale } from "@/locales";

export type SearchItemKind = "lesson" | "challenge" | "term";

export interface SearchItem {
  id: string;
  kind: SearchItemKind;
  title: string;
  subtitle: string;
  href: string;
  meta?: string;
}

function normalizeQuery(value: string): string {
  return value
    .toLowerCase()
    .replace(/[\u2018\u2019'`ʻʼ]/g, "'")
    .trim();
}

/**
 * Builds the public client-side search index over lessons, challenges, and glossary terms.
 * Security invariant: NEVER includes flags, flag hashes, challenge hints, takeaways,
 * or lesson question answers/explanations.
 */
const TERGOV_LABELS: Record<Locale, { shift: string; case: string }> = {
  uz: { shift: "Tergov · Navbatchilik", case: "Tergov · Tergov ishi" },
  en: { shift: "Investigate · SOC shift", case: "Investigate · Case" },
};

export function buildPublicSearchIndex(locale: Locale = DEFAULT_LOCALE): SearchItem[] {
  const lessons = getAllLessons(locale);
  const challenges = getAllServerChallenges(locale);
  const terms = getAllGlossaryEntries(locale);
  const shifts = getAllShifts(locale);
  const cases = getAllCases(locale);

  const items: SearchItem[] = [];

  for (const lesson of lessons) {
    const meta = getLessonMeta(lesson.id, locale);
    items.push({
      id: `lesson:${lesson.id}`,
      kind: "lesson",
      title: lesson.title,
      subtitle: meta?.summary ?? lesson.moduleTitle,
      href: `/darslar/${lesson.id}`,
      meta: lesson.pathTitle,
    });
  }

  for (const challenge of challenges) {
    items.push({
      id: `challenge:${challenge.slug}`,
      kind: "challenge",
      title: challenge.title,
      subtitle: challenge.category,
      href: `/mashq/${challenge.slug}`,
      meta: challenge.difficulty,
    });
  }

  for (const term of terms) {
    items.push({
      id: `term:${term.slug}`,
      kind: "term",
      title: term.term,
      subtitle: term.definition,
      href: `/lugat#${term.slug}`,
    });
  }

  // Tergov SOC shifts & investigation cases: titles and safe category labels only, never answers or explanations.
  for (const shift of shifts) {
    items.push({
      id: `tergov:navbat:${shift.slug}`,
      kind: "challenge",
      title: shift.title,
      subtitle: TERGOV_LABELS[locale].shift,
      href: `/tergov/navbat/${shift.slug}`,
      meta: shift.difficulty,
    });
  }

  for (const item of cases) {
    items.push({
      id: `tergov:ish:${item.slug}`,
      kind: "challenge",
      title: item.title,
      subtitle: TERGOV_LABELS[locale].case,
      href: `/tergov/ish/${item.slug}`,
      meta: item.difficulty,
    });
  }

  return items;
}

export function filterSearchItems(
  items: SearchItem[],
  query: string,
  limit = 12,
): SearchItem[] {
  const q = normalizeQuery(query);
  if (!q) {
    // Show a balanced starter set when query is empty
    const lessons = items.filter((i) => i.kind === "lesson").slice(0, 4);
    const challenges = items.filter((i) => i.kind === "challenge").slice(0, 4);
    const terms = items.filter((i) => i.kind === "term").slice(0, 4);
    return [...lessons, ...challenges, ...terms].slice(0, limit);
  }

  const scored: { item: SearchItem; score: number }[] = [];
  for (const item of items) {
    const title = normalizeQuery(item.title);
    const subtitle = normalizeQuery(item.subtitle);
    const meta = normalizeQuery(item.meta ?? "");

    if (title.startsWith(q)) {
      scored.push({ item, score: 3 });
    } else if (title.includes(q)) {
      scored.push({ item, score: 2 });
    } else if (subtitle.includes(q) || meta.includes(q)) {
      scored.push({ item, score: 1 });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, "uz"));
  return scored.slice(0, limit).map((s) => s.item);
}
