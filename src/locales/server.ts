import { cookies } from "next/headers";
import { cache } from "react";
import { DEFAULT_LOCALE, getMessages, isLocale, LOCALE_COOKIE, type Locale, type Messages } from "@/locales";

/**
 * The interface language chosen with the EN/UZ button, read once per request.
 * Reads a cookie, so callers must render inside <Suspense> (the root layout does this).
 */
export const getLocale = cache(async (): Promise<Locale> => {
  const value = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : DEFAULT_LOCALE;
});

/** UI strings in the language of the current request. */
export async function getRequestMessages(): Promise<Messages> {
  return getMessages(await getLocale());
}
