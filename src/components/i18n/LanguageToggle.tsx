"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { LanguageSwitch } from "@/components/ui";
import { isLocale, LOCALE_COOKIE } from "@/locales";
import { useLocale } from "@/locales/client";

const OPTIONS = [
  { code: "en", label: "EN", ariaLabel: "Switch to English" },
  { code: "uz", label: "UZ", ariaLabel: "O‘zbek tiliga o‘tish" },
];

/** Saves the chosen language in a cookie for a year and re-renders the page with it. */
export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleSelect(code: string) {
    if (!isLocale(code)) return;
    const secure = window.location.protocol === "https:" ? "; secure" : "";
    document.cookie = `${LOCALE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax${secure}`;
    startTransition(() => router.refresh());
  }

  return (
    <LanguageSwitch options={OPTIONS} current={locale} pending={pending} onSelect={handleSelect} />
  );
}
