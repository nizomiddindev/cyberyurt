"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { DEFAULT_LOCALE, getMessages, type Locale, type Messages } from "@/locales";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

/** Gives client components the language the server rendered with, and sets <html lang>. */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function useMessages(): Messages {
  return getMessages(useLocale());
}
