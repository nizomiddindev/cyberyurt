import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, BookOpen, Clock, Layers, ShieldAlert } from "lucide-react";
import { BannerArt, type BannerArtVariant } from "@/components/ui/art";
import { TergovBannerArt } from "@/components/ui/art/TergovArt";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** First screen for guests: big split hero with terminal story in a raised window over banner art. */
export function HomeHero({
  titleStart,
  titleAccent,
  text,
  actions,
  secondaryLink,
  visual,
}: {
  titleStart: string;
  titleAccent: string;
  text: string;
  actions: ReactNode;
  secondaryLink?: { href: string; label: string; lang?: string };
  visual: ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 items-center gap-8 pt-2 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:gap-12 lg:pt-6">
      <div className="flex min-w-0 flex-col gap-5">
        <h1 className="animate-rise font-display text-[32px] font-bold leading-[1.12] tracking-tight text-ink sm:text-[38px] lg:text-[42px]">
          {titleStart}{" "}
          <span className="block text-accent">{titleAccent}</span>
        </h1>
        <p className="animate-rise max-w-[54ch] text-base leading-7 text-ink-muted sm:text-[18px] sm:leading-8">
          {text}
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">{actions}</div>
        {secondaryLink ? (
          <div>
            <Link
              href={secondaryLink.href}
              lang={secondaryLink.lang}
              className={`group inline-flex min-h-11 sm:min-h-8 items-center gap-1.5 text-sm font-semibold text-ink-muted transition-colors hover:text-accent ${focusRing}`}
            >
              <span>{secondaryLink.label}</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        ) : null}
      </div>

      <div className="min-w-0">{visual}</div>
    </section>
  );
}

export interface GuestStatItem {
  value: number;
  label: string;
}

/** Strip of 4 real numbers computed from site content. */
export function GuestStatsStrip({ items }: { items: readonly GuestStatItem[] }) {
  return (
    <dl className="grid grid-cols-2 divide-y divide-line overflow-hidden rounded-lg border border-line bg-card shadow-card sm:grid-cols-4 sm:divide-x sm:divide-y-0">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col items-center justify-center gap-1 px-4 py-5 text-center">
          <dt className="order-2 text-sm font-semibold text-ink-muted">{item.label}</dt>
          <dd className="order-1 font-display text-2xl font-bold text-ink tabular-nums sm:text-3xl">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export interface GuestStepItem {
  title: string;
  text: string;
  linkLabel: string;
  href: string;
}

const STEP_ART_VARIANTS: readonly BannerArtVariant[] = [
  "step-learn",
  "step-practice",
  "step-compete",
];

/** "Qanday o‘rganasiz" as 3 cards with custom SVG art (O‘rgan, Mashq qil, Bellash). */
export function GuestHowCards({ items }: { items: readonly GuestStepItem[] }) {
  return (
    <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {items.map((item, index) => (
        <li
          key={item.href}
          className="animate-rise flex flex-col overflow-hidden rounded-lg border border-line bg-card shadow-card transition-colors hover:border-line-strong"
          style={{ animationDelay: `${index * 60}ms` }}
        >
          <div className="relative h-36 w-full overflow-hidden border-b border-line bg-deep">
            <BannerArt variant={STEP_ART_VARIANTS[index] ?? "step-learn"} />
            <span className="absolute left-3 top-3 inline-flex h-7 min-w-7 items-center justify-center rounded-[4px] border border-line-strong bg-page/90 px-2 font-mono text-xs font-semibold text-accent tabular-nums">
              0{index + 1}
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between gap-4 p-5">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-[15px] leading-6 text-ink-muted">
                {item.text}
              </p>
            </div>
            <Link
              href={item.href}
              className={`group inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-accent hover:underline ${focusRing}`}
            >
              <span>{item.linkLabel}</span>
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </li>
      ))}
    </ol>
  );
}

export interface GuestPathCardItem {
  id: string;
  title: string;
  levelLabel: string;
  outcome: string;
  modulesLabel: string;
  lessonsLabel: string;
  minutesLabel: string;
  href: string;
  actionLabel: string;
  artVariant: BannerArtVariant;
}

/** The two learning paths presented as wide cards on Guest Home. */
export function GuestPathsList({ items }: { items: readonly GuestPathCardItem[] }) {
  return (
    <div className="flex flex-col gap-5">
      {items.map((item, idx) => (
        <article
          key={item.id}
          className="animate-rise grid grid-cols-1 overflow-hidden rounded-lg border border-line bg-card shadow-card transition-colors hover:border-line-strong md:grid-cols-[260px_minmax(0,1fr)] lg:grid-cols-[300px_minmax(0,1fr)]"
          style={{ animationDelay: `${idx * 70}ms` }}
        >
          <div className="relative h-44 w-full overflow-hidden border-b border-line bg-deep md:h-auto md:border-b-0 md:border-r">
            <BannerArt variant={item.artVariant} />
          </div>
          <div className="flex flex-col justify-between gap-4 p-5 sm:p-6">
            <div className="flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={idx === 0 ? "accent" : "info"}>{item.levelLabel}</Badge>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle tabular-nums">
                  <Layers size={13} aria-hidden="true" />
                  {item.modulesLabel}
                </span>
                <span aria-hidden="true" className="text-ink-subtle">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle tabular-nums">
                  <BookOpen size={13} aria-hidden="true" />
                  {item.lessonsLabel}
                </span>
                <span aria-hidden="true" className="text-ink-subtle">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle tabular-nums">
                  <Clock size={13} aria-hidden="true" />
                  {item.minutesLabel}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                {item.title}
              </h3>
              <p className="max-w-[66ch] text-base leading-6 text-ink-muted">
                {item.outcome}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line pt-4">
              <LinkButton href={item.href} variant={idx === 0 ? "primary" : "info"}>
                <span>{item.actionLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Final call-to-action band at the bottom of Guest Home. */
export function GuestFinalCta({
  title,
  text,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  text: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
}) {
  return (
    <section className="relative overflow-hidden rounded-lg border border-line-strong bg-card shadow-card">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30">
        <BannerArt variant="hero" />
      </div>
      <div className="relative z-10 flex flex-col items-start justify-between gap-6 px-6 py-8 sm:px-8 sm:py-10 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
            {title}
          </h2>
          <p className="max-w-[58ch] text-base leading-7 text-ink-muted">{text}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <LinkButton href={primaryHref} variant="primary" size="lg">
            <span>{primaryLabel}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </LinkButton>
          <LinkButton href={secondaryHref} variant="secondary" size="lg">
            {secondaryLabel}
          </LinkButton>
        </div>
      </div>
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
    <section className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
          {title}
        </h2>
        {link ? (
          <Link
            href={link.href}
            className={`group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-accent ${focusRing}`}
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
    <section className="flex h-full flex-col rounded-lg border border-line bg-card px-5 py-4 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h2 className="font-display text-lg font-bold tracking-tight text-ink">{title}</h2>
        {link ? (
          <Link
            href={link.href}
            className={`group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-accent ${focusRing}`}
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

export interface WeekCircleItem {
  day: string;
  label: string;
  done: boolean;
  isToday: boolean;
  statusLabel: string;
}

/** Wide Tergov SOC simulator spotlight card shown on Guest Home. */
export function GuestTergovCard({
  eyebrow,
  title,
  text,
  shiftsLabel,
  casesLabel,
  actionLabel,
  href = "/tergov",
}: {
  eyebrow: string;
  title: string;
  text: string;
  shiftsLabel: string;
  casesLabel: string;
  actionLabel: string;
  href?: string;
}) {
  return (
    <article className="animate-rise grid grid-cols-1 overflow-hidden rounded-lg border border-accent/40 bg-card shadow-card transition-colors hover:border-accent md:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex flex-col justify-between gap-4 p-5 sm:p-6">
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">
              <ShieldAlert size={13} aria-hidden="true" />
              <span>{eyebrow}</span>
            </Badge>
            <span className="font-mono text-xs text-ink-subtle tabular-nums">
              {shiftsLabel}
            </span>
            <span aria-hidden="true" className="text-ink-subtle">·</span>
            <span className="font-mono text-xs text-ink-subtle tabular-nums">
              {casesLabel}
            </span>
          </div>
          <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {title}
          </h3>
          <p className="max-w-[64ch] text-base leading-6 text-ink-muted">{text}</p>
        </div>
        <div className="flex flex-wrap items-center justify-start gap-3 border-t border-line pt-4">
          <LinkButton href={href} variant="primary">
            <span>{actionLabel}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </LinkButton>
        </div>
      </div>
      <div className="relative h-44 w-full overflow-hidden border-t border-line bg-deep md:h-auto md:border-l md:border-t-0">
        <TergovBannerArt />
      </div>
    </article>
  );
}
