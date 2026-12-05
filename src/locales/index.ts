import en from "@/locales/en.json";
import enPage from "@/locales/en-page.json";
import uz from "@/locales/uz.json";

export type Messages = typeof uz;
export type EnPageMessages = typeof enPage;

/** Interface languages. Lessons, challenges and other content stay in Uzbek. */
export const LOCALES = ["uz", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "uz";

/** Cookie that remembers the chosen interface language (no personal data). */
export const LOCALE_COOKIE = "cy-lang";

const MESSAGES: Record<Locale, Messages> = { uz, en };

export function isLocale(value: unknown): value is Locale {
  return value === "uz" || value === "en";
}

/**
 * UI strings for a language. Without an argument it returns Uzbek: use that only where
 * no request is available (metadata, build-time code). Server components use
 * `getRequestMessages()` from `@/locales/server`, client components `useMessages()`.
 */
export function getMessages(locale: Locale = DEFAULT_LOCALE): Messages {
  return MESSAGES[locale];
}

/** Fills `{name}` placeholders: formatMessage("Task {n}", { n: 2 }) -> "Task 2". */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) =>
    key in values ? String(values[key]) : whole,
  );
}

/** Language of the page in the browser (set by LocaleProvider); Uzbek on the server. */
export function getDocumentLocale(): Locale {
  if (typeof document === "undefined") return DEFAULT_LOCALE;
  return isLocale(document.documentElement.lang) ? document.documentElement.lang : DEFAULT_LOCALE;
}

export function getEnPageMessages(): EnPageMessages {
  return enPage;
}
