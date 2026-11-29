import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

/**
 * Challenge of the day. Full mode is the solid lime highlight card; compact
 * mode sits quietly alongside the dashboard's primary "Davom et" panel.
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
  compact = false,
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
  compact?: boolean;
}) {
  if (compact) {
    return (
      <Link
        href={href}
        className="animate-rise group flex h-full flex-col justify-between gap-3 rounded-lg border border-line bg-card p-4 transition-colors hover:border-line-strong hover:bg-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-5"
      >
        <span className="flex items-center justify-between gap-3 font-mono text-xs">
          <span className="rounded-sm bg-accent-soft px-2 py-0.5 font-medium text-accent">
            {eyebrow}
          </span>
          <span className="text-ink-subtle">{dateLabel}</span>
        </span>
        <span className="flex flex-col gap-1">
          <span className="font-display text-lg font-bold leading-snug text-ink group-hover:text-accent">
            {title}
          </span>
          <span className="text-xs text-ink-muted">{meta}</span>
        </span>
        <span className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
            {solved ? (
              <>
                <CheckCircle2 size={15} aria-hidden="true" className="text-ok" />
                {solvedLabel}
              </>
            ) : (
              <>
                {actionLabel}
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </>
            )}
          </span>
          <span className="text-ink-subtle">{countdown}</span>
        </span>
      </Link>
    );
  }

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
