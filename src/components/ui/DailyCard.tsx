import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

/**
 * Challenge of the day: the one solid lime block on a page. Everything on it is
 * near-black on lime, so it is found at a glance.
 */
export function DailyCard({
  eyebrow,
  dateLabel,
  title,
  meta,
  href,
  actionLabel,
  solvedLabel,
  solved,
  countdown,
}: {
  eyebrow: string;
  dateLabel: string;
  title: string;
  meta: string;
  href: string;
  actionLabel: string;
  solvedLabel: string;
  solved: boolean;
  countdown?: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="animate-rise group flex h-full flex-col justify-between gap-6 rounded-lg bg-accent p-5 text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-6"
    >
      <span className="flex items-start justify-between gap-4 font-mono text-xs font-medium">
        <span>{eyebrow}</span>
        <span>{dateLabel}</span>
      </span>
      <span className="flex flex-col gap-2">
        <span className="font-display text-2xl font-bold leading-tight sm:text-3xl">{title}</span>
        <span className="text-sm font-medium">{meta}</span>
      </span>
      <span className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-on-accent/25 pt-4 text-sm">
        <span className="inline-flex items-center gap-2 font-semibold">
          {solved ? (
            <>
              <CheckCircle2 size={18} aria-hidden="true" />
              {solvedLabel}
            </>
          ) : (
            <>
              {actionLabel}
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </>
          )}
        </span>
        {countdown}
      </span>
    </Link>
  );
}
