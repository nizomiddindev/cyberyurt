import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, Flame } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { ProgressBar } from "@/components/ui/ProgressBar";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** First screen for guests: what this is, two ways to start, and a live terminal. */
export function HomeHero({
  titleStart,
  titleAccent,
  text,
  actions,
  stats,
  visual,
}: {
  titleStart: string;
  titleAccent: string;
  text: string;
  actions: ReactNode;
  stats: { value: number; label: string }[];
  visual: ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 items-center gap-8 py-2 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 lg:py-8">
      <div className="flex min-w-0 flex-col gap-6">
        <h1 className="animate-rise font-display text-[26px] font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-[42px]">
          {titleStart} <span className="block text-accent">{titleAccent}</span>
        </h1>
        <p className="animate-rise max-w-[56ch] text-base leading-7 text-ink-muted sm:text-lg sm:leading-8">
          {text}
        </p>
        <div className="flex flex-wrap gap-3">{actions}</div>
        <dl className="grid grid-cols-4 divide-x divide-line border-y border-line">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse px-3 py-4 first:pl-0 sm:px-5">
              <dt className="text-xs text-ink-subtle sm:text-sm">{stat.label}</dt>
              <dd className="font-mono text-2xl font-semibold leading-tight text-ink tabular-nums sm:text-3xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="min-w-0">{visual}</div>
    </section>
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

export interface CategoryBoardItem {
  name: string;
  info: string;
  icon: ReactNode;
  href: string;
  solved: number;
  total: number;
  countLabel: string;
}

/** All categories in one panel: what each is about and how far the student got. */
export function CategoryBoard({ items }: { items: CategoryBoardItem[] }) {
  return (
    <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item.name} className="bg-card">
          <Link
            href={item.href}
            className="group flex h-full flex-col gap-3 p-4 transition-colors hover:bg-card-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:p-5"
          >
            <span className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-3 text-base font-semibold text-ink">
                <span
                  aria-hidden="true"
                  className="text-ink-muted transition-colors group-hover:text-accent [&_svg]:h-5 [&_svg]:w-5"
                >
                  {item.icon}
                </span>
                {item.name}
              </span>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="shrink-0 text-ink-subtle transition-colors group-hover:text-accent"
              />
            </span>
            <span className="flex-1 text-sm leading-6 text-ink-muted">{item.info}</span>
            <span className="flex flex-col gap-2">
              <span className="font-mono text-xs tabular-nums text-ink-subtle">
                {item.countLabel}
              </span>
              {item.solved > 0 ? (
                <ProgressBar value={item.solved} max={item.total} label={item.name} />
              ) : null}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Panel with its own heading row, used next to the lime daily card. */
export function Panel({
  title,
  link,
  children,
}: {
  title: string;
  link: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <section className="flex h-full flex-col rounded-lg border border-line bg-card px-4 py-3 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h2 className="font-display text-lg font-bold tracking-tight text-ink">{title}</h2>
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
      </div>
      {children}
    </section>
  );
}

/** Ranking that nobody is in yet: three free places. */
export function EmptyRanks({ text }: { text: string }) {
  return (
    <div className="flex flex-1 flex-col justify-between gap-3">
      <ol aria-hidden="true" className="flex flex-col">
        {[1, 2, 3].map((rank) => (
          <li
            key={rank}
            className="flex min-h-12 items-center gap-3 border-b border-line last:border-b-0"
          >
            <span className="w-5 font-mono text-sm text-ink-subtle">{rank}</span>
            <span className="h-8 w-8 rounded-md border border-dashed border-line-strong" />
            <span
              className="h-2 rounded-full bg-line"
              style={{ width: `${46 - rank * 9}%` }}
            />
          </li>
        ))}
      </ol>
      <p className="pb-1 text-sm leading-6 text-ink-muted">{text}</p>
    </div>
  );
}

export interface IslandPath {
  id: string;
  title: string;
  lessons: { id: string; href: string; title: string; done: boolean }[];
}

/** The education section as a sheet of paper on the dark page. */
export function LessonIsland({ paths, doneLabel }: { paths: IslandPath[]; doneLabel: string }) {
  return (
    <div className="theme-study grid grid-cols-1 gap-8 rounded-lg p-5 sm:p-8 lg:grid-cols-2 lg:gap-12">
      {paths.map((path) => (
        <div key={path.id} className="flex flex-col gap-3">
          <h3 className="font-display text-lg font-bold tracking-tight text-ink">{path.title}</h3>
          <ol className="flex flex-col border-t border-line-strong">
            {path.lessons.map((lesson, index) => (
              <li key={lesson.id} className="border-b border-line">
                <Link
                  href={lesson.href}
                  className={`group flex min-h-12 items-center gap-4 py-2 ${focusRing}`}
                >
                  <span className="w-6 shrink-0 font-mono text-sm tabular-nums text-ink-subtle">
                    {lesson.done ? (
                      <>
                        <Check size={18} strokeWidth={3} aria-hidden="true" className="text-ok" />
                        <span className="sr-only">{doneLabel}</span>
                      </>
                    ) : (
                      String(index + 1).padStart(2, "0")
                    )}
                  </span>
                  <span className="min-w-0 flex-1 text-base font-medium text-ink group-hover:text-accent">
                    {lesson.title}
                  </span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-ink-subtle transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

/** Wide link with a small drawn example on top (no pictures). */
export function FeatureLink({
  href,
  title,
  text,
  example,
}: {
  href: string;
  title: string;
  text: string;
  example: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-card transition-colors hover:border-line-strong ${focusRing}`}
    >
      <span className="flex min-h-36 flex-1 flex-col justify-center border-b border-line bg-deep px-5 py-5 sm:px-6">
        {example}
      </span>
      <span className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
        <span className="flex flex-col gap-1">
          <span className="font-display text-lg font-bold tracking-tight text-ink group-hover:text-accent">
            {title}
          </span>
          <span className="text-sm leading-6 text-ink-muted">{text}</span>
        </span>
        <ArrowRight
          size={20}
          aria-hidden="true"
          className="shrink-0 text-ink-subtle transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
        />
      </span>
    </Link>
  );
}

/** A suspicious message with its giveaway underlined. */
export function MessageExample({
  before,
  marked,
  note,
}: {
  before: string;
  marked: string;
  note: string;
}) {
  return (
    <span className="flex flex-col gap-2">
      <span className="max-w-sm rounded-lg rounded-bl-sm border border-line bg-card-hover px-4 py-3 text-sm leading-6 text-ink">
        {before}{" "}
        <span className="inline-block max-w-full break-words rounded-sm bg-bad/15 px-0.5 underline decoration-bad decoration-wavy decoration-2 underline-offset-4">
          {marked}
        </span>
      </span>
      <span className="text-xs text-bad">{note}</span>
    </span>
  );
}

/** Encoded text turning into plain text. */
export function ConvertExample({ rows }: { rows: { from: string; to: string }[] }) {
  return (
    <span className="flex flex-col gap-2 font-mono text-sm">
      {rows.map((row) => (
        <span key={row.from} className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
          <span className="break-all text-ink-muted">{row.from}</span>
          <ArrowRight size={14} aria-hidden="true" className="shrink-0 text-ink-subtle" />
          <span className="font-semibold text-accent">{row.to}</span>
        </span>
      ))}
    </span>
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

/** Top of the home page for a signed-in student. */
export function StatusStrip({
  username,
  greeting,
  title,
  levelText,
  xpText,
  xpIntoLevel,
  xpForNextLevel,
  progressLabel,
  streak,
  streakLabel,
  profileHref,
}: {
  username: string;
  greeting: string;
  title: string;
  levelText: string;
  xpText: string;
  xpIntoLevel: number;
  xpForNextLevel: number;
  progressLabel: string;
  streak: number;
  streakLabel: string;
  profileHref: string;
}) {
  return (
    <section className="animate-rise grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.2fr)_auto]">
      <Link
        href={profileHref}
        className="group flex items-center gap-4 bg-card p-5 hover:bg-card-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
      >
        <Avatar username={username} size={56} />
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="font-mono text-xs text-accent">{title}</span>
          <h1 className="truncate font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {greeting}
          </h1>
        </span>
      </Link>
      <div className="flex flex-col justify-center gap-2 bg-card p-5">
        <span className="flex items-baseline justify-between gap-3 text-sm">
          <span className="font-medium text-ink">{levelText}</span>
          <span className="font-mono text-xs tabular-nums text-ink-muted">{xpText}</span>
        </span>
        <ProgressBar value={xpIntoLevel} max={xpForNextLevel} label={progressLabel} />
      </div>
      <div className="flex items-center gap-3 bg-card p-5 md:px-8">
        <Flame
          size={24}
          aria-hidden="true"
          className={streak > 0 ? "text-accent" : "text-ink-subtle"}
        />
        <span className="flex flex-col">
          <span className="font-mono text-2xl font-semibold leading-none text-ink tabular-nums">
            {streak}
          </span>
          <span className="text-xs text-ink-subtle">{streakLabel}</span>
        </span>
      </div>
    </section>
  );
}
