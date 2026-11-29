import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Check, Flame } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** First screen for guests: clear title, one line, one primary action, and a live terminal. */
export function HomeHero({
  titleStart,
  titleAccent,
  text,
  actions,
  visual,
}: {
  titleStart: string;
  titleAccent: string;
  text: string;
  actions: ReactNode;
  visual: ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 items-center gap-8 py-2 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:py-8">
      <div className="flex min-w-0 flex-col gap-6">
        <h1 className="animate-rise font-display text-[26px] font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-[42px]">
          {titleStart} <span className="block text-accent">{titleAccent}</span>
        </h1>
        <p className="animate-rise max-w-[54ch] text-base leading-7 text-ink-muted sm:text-lg sm:leading-8">
          {text}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">{actions}</div>
      </div>
      <div className="min-w-0">{visual}</div>
    </section>
  );
}

/** Quiet inline text link (used next to a single primary CTA). */
export function QuietLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-accent ${focusRing}`}
    >
      {children}
    </Link>
  );
}

export interface GuestStepItem {
  title: string;
  text: string;
  linkLabel: string;
  href: string;
}

/** Three numbered rows on guest home: 1 O‘rgan, 2 Mashq qil, 3 Bellash. */
export function GuestFlowList({ items }: { items: readonly GuestStepItem[] }) {
  return (
    <ol className="overflow-hidden rounded-lg border border-line bg-card">
      {items.map((item, index) => (
        <li
          key={item.href}
          className="flex flex-col gap-3 border-b border-line px-5 py-5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6"
        >
          <div className="flex min-w-0 items-start gap-4">
            <span className="mt-0.5 w-7 shrink-0 font-mono text-lg font-semibold text-accent tabular-nums">
              {index + 1}
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-bold tracking-tight text-ink">
                {item.title}
              </h2>
              <p className="mt-1 max-w-[60ch] text-sm leading-6 text-ink-muted">
                {item.text}
              </p>
            </div>
          </div>
          <Link
            href={item.href}
            className={`group inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start text-sm font-medium text-ink-muted transition-colors hover:text-accent sm:self-center ${focusRing}`}
          >
            <span>{item.linkLabel}</span>
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** Heading with an optional link on the right, then the content. */
export function HomeSection({
  title,
  link,
  children,
}: {
  title: string;
  link?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-x-4">
        <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
          {title}
        </h2>
        {link ? (
          <Link
            href={link.href}
            className={`group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-accent ${focusRing}`}
          >
            {link.label}
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        ) : null}
      </div>
      {children}
    </section>
  );
}

/** Panel with its own heading row. */
export function Panel({
  title,
  link,
  children,
}: {
  title: string;
  link?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <section className="flex h-full flex-col rounded-lg border border-line bg-card px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h2 className="font-display text-lg font-bold tracking-tight text-ink">{title}</h2>
        {link ? (
          <Link
            href={link.href}
            className={`group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-accent ${focusRing}`}
          >
            {link.label}
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-12 border-t border-line lg:grid-cols-2">
      {items.map((item) => (
        <div key={item.q} className="flex flex-col gap-2 border-b border-line py-5">
          <dt className="text-base font-semibold text-ink">{item.q}</dt>
          <dd className="max-w-[60ch] text-[15px] leading-7 text-ink-muted">{item.a}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Quiet top greeting for the signed-in dashboard. */
export function DashboardGreeting({
  greeting,
  subtitle,
}: {
  greeting: string;
  subtitle: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="animate-rise font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-[28px]">
        {greeting}
      </h1>
      <p className="text-sm leading-6 text-ink-muted">{subtitle}</p>
    </div>
  );
}

export interface WeekCircleItem {
  day: string;
  label: string;
  done: boolean;
  isToday: boolean;
  statusLabel: string;
}

/** Current week (Mon–Sun) as 7 day circles alongside the streak count. */
export function WeekStreakCard({
  title,
  streak,
  streakLabel,
  days,
}: {
  title: string;
  streak: number;
  streakLabel: string;
  days: WeekCircleItem[];
}) {
  return (
    <section
      aria-label={title}
      className="flex h-full flex-col justify-between gap-4 rounded-lg border border-line bg-card p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
          {title}
        </h2>
        <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-ink tabular-nums">
          <Flame
            size={16}
            aria-hidden="true"
            className={streak > 0 ? "text-accent" : "text-ink-subtle"}
          />
          <span>{streak}</span>
          <span className="font-sans text-xs font-normal text-ink-muted">
            {streakLabel}
          </span>
        </span>
      </div>

      <ol className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {days.map((item) => {
          const circleClass = item.done
            ? `bg-accent text-on-accent ${
                item.isToday ? "ring-2 ring-accent ring-offset-2 ring-offset-card" : ""
              }`
            : item.isToday
              ? "border-2 border-accent bg-accent-soft text-accent"
              : "border border-line bg-deep text-ink-subtle";

          return (
            <li key={item.day} className="flex flex-col items-center gap-1.5">
              <span
                aria-label={`${item.label}: ${item.statusLabel}`}
                title={`${item.label} — ${item.statusLabel}`}
                className={`flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-semibold ${circleClass}`}
              >
                {item.done ? (
                  <Check size={16} strokeWidth={3} aria-hidden="true" />
                ) : item.isToday ? (
                  <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                ) : null}
              </span>
              <span
                className={`font-mono text-[11px] ${
                  item.isToday ? "font-semibold text-ink" : "text-ink-subtle"
                }`}
              >
                {item.label}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** Current learning path progress card on the dashboard. */
export function PathProgressCard({
  eyebrow,
  title,
  countText,
  done,
  total,
  href,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  countText: string;
  done: number;
  total: number;
  href: string;
  linkLabel: string;
}) {
  return (
    <section className="flex h-full flex-col justify-between gap-4 rounded-lg border border-line bg-card p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle">
            {eyebrow}
          </span>
          <h2 className="mt-1 font-display text-lg font-bold tracking-tight text-ink">
            {title}
          </h2>
        </div>
        <span className="shrink-0 font-mono text-xs tabular-nums text-ink-muted">
          {countText}
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <ProgressBar value={done} max={total || 1} label={title} />
        <Link
          href={href}
          className={`group inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-medium text-ink-muted transition-colors hover:text-accent ${focusRing}`}
        >
          <span>{linkLabel}</span>
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}

export interface RecommendedChallengeItem {
  slug: string;
  title: string;
  meta: string;
  href: string;
}

/** Compact list of 3 recommended challenges on the dashboard. */
export function RecommendedChallengesCard({
  title,
  allHref,
  allLabel,
  items,
  emptyText,
  emptyHref,
  emptyActionLabel,
}: {
  title: string;
  allHref: string;
  allLabel: string;
  items: RecommendedChallengeItem[];
  emptyText: string;
  emptyHref: string;
  emptyActionLabel: string;
}) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h2 className="font-display text-lg font-bold tracking-tight text-ink">
          {title}
        </h2>
        <Link
          href={allHref}
          className={`group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-accent ${focusRing}`}
        >
          <span>{allLabel}</span>
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      {items.length > 0 ? (
        <ul className="overflow-hidden rounded-lg border border-line bg-card">
          {items.map((item) => (
            <li key={item.slug} className="border-b border-line last:border-b-0">
              <Link
                href={item.href}
                className={`group flex min-h-14 items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-card-hover sm:px-5 ${focusRing}`}
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-ink group-hover:text-accent sm:text-base">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block font-mono text-xs text-ink-subtle">
                    {item.meta}
                  </span>
                </span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-ink-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-card px-5 py-4">
          <p className="text-sm text-ink-muted">{emptyText}</p>
          <Link
            href={emptyHref}
            className={`inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent hover:underline ${focusRing}`}
          >
            <span>{emptyActionLabel}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      )}
    </section>
  );
}
