"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { LinkButton } from "./Button";

export function shouldShowProfileSetupBanner(pathname: string | null): boolean {
  if (!pathname) return true;
  if (pathname === "/profil-sozlash" || pathname.startsWith("/profil-sozlash/")) {
    return false;
  }
  if (pathname === "/maxfiylik" || pathname.startsWith("/maxfiylik/")) {
    return false;
  }
  return true;
}

function ProfileSetupBannerInner({
  text,
  actionLabel,
  href,
}: {
  text: string;
  actionLabel: string;
  href: string;
}) {
  const pathname = usePathname();
  if (!shouldShowProfileSetupBanner(pathname)) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={actionLabel}
      className="border-b border-accent/40 bg-accent-soft"
    >
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <p className="flex min-w-0 items-center gap-2 text-sm text-ink">
          <AlertCircle size={16} aria-hidden="true" className="shrink-0 text-accent" />
          <span>{text}</span>
        </p>
        <LinkButton href={href} variant="primary">
          {actionLabel}
        </LinkButton>
      </div>
    </div>
  );
}

/** Shown on every page except /profil-sozlash and /maxfiylik when signed in without a profile. */
export function ProfileSetupBanner(props: {
  text: string;
  actionLabel: string;
  href: string;
}) {
  return (
    <Suspense fallback={null}>
      <ProfileSetupBannerInner {...props} />
    </Suspense>
  );
}
