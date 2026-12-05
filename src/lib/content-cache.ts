import fs from "node:fs";
import path from "node:path";
import { DEFAULT_LOCALE, type Locale } from "@/locales";

/**
 * Reads content (lessons, challenges...) from disk once per server process.
 * Content files cannot change while a deployed site runs, and pages ask for the
 * same list many times. In development and tests it reads the disk every time,
 * so edits are visible at once.
 */
export function cachedContent<T>(load: () => T): () => T {
  let saved: { value: T } | null = null;
  return () => {
    if (process.env.NODE_ENV !== "production") return load();
    saved ??= { value: load() };
    return saved.value;
  };
}

/** Same for lists: every caller gets its own array, so sorting it is safe. */
export function cachedList<T>(load: () => T[]): () => T[] {
  const read = cachedContent(load);
  return () => [...read()];
}

/**
 * One cached copy per language. English files live in content/en/ and mirror the Uzbek ones;
 * a loader falls back to the Uzbek file whenever the English one is missing or broken.
 */
export function cachedByLocale<T>(load: (locale: Locale) => T): (locale?: Locale) => T {
  const perLocale: Record<Locale, () => T> = {
    uz: cachedContent(() => load("uz")),
    en: cachedContent(() => load("en")),
  };
  return (locale = DEFAULT_LOCALE) => perLocale[locale]();
}

export function cachedListByLocale<T>(load: (locale: Locale) => T[]): (locale?: Locale) => T[] {
  const read = cachedByLocale(load);
  return (locale) => [...read(locale)];
}

/** Path of the English copy of a content file, e.g. englishContentPath("lessons", "x.md"). */
export function englishContentPath(...parts: string[]): string {
  return path.join(process.cwd(), "content", "en", ...parts);
}

/**
 * Parses the English copy when locale is "en" and the file exists; otherwise (or if it fails
 * to parse) returns the Uzbek value. A broken translation never breaks a page.
 */
export function withEnglish<T>(
  locale: Locale,
  parts: string[],
  uzbek: T,
  parse: (raw: string) => T,
): T {
  if (locale !== "en") return uzbek;
  const file = englishContentPath(...parts);
  if (!fs.existsSync(file)) return uzbek;
  try {
    return parse(fs.readFileSync(file, "utf-8"));
  } catch (err) {
    console.warn(`English content ${parts.join("/")} ignored:`, err instanceof Error ? err.message : err);
    return uzbek;
  }
}
