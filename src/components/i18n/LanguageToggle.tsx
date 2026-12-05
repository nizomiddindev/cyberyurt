"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { LanguageSwitchButton } from "@/components/ui";
import { LOCALE_COOKIE } from "@/locales";
import { useLocale, useMessages } from "@/locales/client";

/** Saves the other language in a cookie for a year and re-renders the page with it. */
export function LanguageToggle() {
  const locale = useLocale();
  const messages = useMessages();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const next = locale === "en" ? "uz" : "en";

  function handleClick() {
    const secure = window.location.protocol === "https:" ? "; secure" : "";
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax${secure}`;
    startTransition(() => router.refresh());
  }

  return (
    <LanguageSwitchButton
      label={messages.language.switchTo}
      ariaLabel={messages.language.switchLabel}
      lang={next}
      pending={pending}
      onClick={handleClick}
    />
  );
}
