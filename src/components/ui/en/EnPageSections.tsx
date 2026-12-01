import Link from "next/link";
import type { ReactNode } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  BookOpen,
  ExternalLink,
  Fish,
  Lock,
  ShieldAlert,
  Terminal,
  Trophy,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import {
  EnArchitectureDiagram,
  EnHeroArt,
  type ArchitectureDiagramLabels,
} from "./EnArt";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Section 1: Hero with problem/answer framing, GitHub link, and code-drawn SVG art. */
export function EnHero({
  eyebrow,
  title,
  problemSentence,
  answerSentence,
  etymology,
  primaryCta,
  primaryHref,
  secondaryCta,
  secondaryHref,
  artLabel,
}: {
  eyebrow: string;
  title: string;
  problemSentence: string;
  answerSentence: string;
  etymology: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
  artLabel: string;
}) {
  return (
    <section className="grid grid-cols-1 items-center gap-8 pt-2 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12 lg:pt-4">
      <div className="flex min-w-0 flex-col gap-4">
        <div className="self-start">
          <Badge tone="accent">{eyebrow}</Badge>
        </div>

        <h1 className="animate-rise font-display text-[30px] font-bold leading-[1.14] tracking-tight text-ink sm:text-[38px] lg:text-[40px]">
          {title}
        </h1>

        <p className="animate-rise max-w-[60ch] text-base leading-7 text-ink-muted sm:text-[17px] sm:leading-8">
          {problemSentence} {answerSentence}
        </p>

        <p className="max-w-[58ch] border-l-2 border-accent pl-3 text-sm leading-6 text-ink-subtle">
          {etymology}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={primaryHref}
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-[5px] border border-accent bg-accent px-5 py-2 text-base font-semibold text-on-accent transition-[background-color,border-color,transform] duration-150 hover:border-accent-hover hover:bg-accent-hover active:scale-[0.98] ${focusRing}`}
          >
            <span>{primaryCta}</span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>

          <a
            href={secondaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-[5px] border border-line-strong bg-transparent px-5 py-2 text-base font-semibold text-ink transition-[background-color,border-color,transform] duration-150 hover:border-ink-subtle hover:bg-card-hover active:scale-[0.98] ${focusRing}`}
          >
            <span>{secondaryCta}</span>
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="min-w-0">
        <EnHeroArt ariaLabel={artLabel} />
      </div>
    </section>
  );
}

export interface EnStatTile {
  value: number;
  label: string;
  detail: string;
}

/** Section 2: Real-number strip computed from repository loaders. */
export function EnStatsStrip({
  ariaLabel,
  items,
}: {
  ariaLabel: string;
  items: readonly EnStatTile[];
}) {
  return (
    <section aria-label={ariaLabel}>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line shadow-card sm:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col justify-between gap-1 bg-card px-4 py-4 sm:px-5 sm:py-5"
          >
            <dd className="order-1 font-display text-2xl font-bold text-accent tabular-nums sm:text-3xl">
              {item.value}
            </dd>
            <dt className="order-2 text-sm font-semibold text-ink">{item.label}</dt>
            <dd className="order-3 text-xs leading-5 text-ink-subtle">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Shared section wrapper with clean heading rule and intro text. */
export function EnSection({
  id,
  heading,
  intro,
  children,
}: {
  id?: string;
  heading: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 className="flex items-center gap-3 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
          <span>{heading}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </h2>
        {intro ? (
          <p className="max-w-[72ch] text-base leading-7 text-ink-muted">{intro}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export type EnInsideIconKey =
  | "lessons"
  | "challenges"
  | "tergov"
  | "qopqon"
  | "tools"
  | "ranking";

export interface EnInsideCardItem {
  icon: EnInsideIconKey;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
}

function InsideIcon({ icon }: { icon: EnInsideIconKey }) {
  switch (icon) {
    case "lessons":
      return <BookOpen size={18} aria-hidden="true" />;
    case "challenges":
      return <Terminal size={18} aria-hidden="true" />;
    case "tergov":
      return <ShieldAlert size={18} aria-hidden="true" />;
    case "qopqon":
      return <Fish size={18} aria-hidden="true" />;
    case "tools":
      return <Wrench size={18} aria-hidden="true" />;
    case "ranking":
      return <Trophy size={18} aria-hidden="true" />;
  }
}

/** Section 4: Compact cards showing each part of the platform. */
export function EnInsideGrid({ items }: { items: readonly EnInsideCardItem[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li
          key={item.href}
          className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-card p-5 shadow-card transition-colors hover:border-line-strong"
        >
          <div className="flex flex-col gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-line-strong bg-deep text-accent">
              <InsideIcon icon={item.icon} />
            </span>
            <h3 className="font-display text-lg font-bold tracking-tight text-ink">
              {item.title}
            </h3>
            <p className="text-sm leading-6 text-ink-muted">{item.description}</p>
          </div>

          <Link
            href={item.href}
            className={`group inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-accent hover:underline ${focusRing}`}
          >
            <span>{item.linkLabel}</span>
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export interface EnUzbekGloss {
  uz: string;
  en: string;
}

export interface EnTourStepItem {
  number: number;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  labels: readonly EnUzbekGloss[];
}

/** Section 5: 4 numbered guided-tour steps plus a live Uzbek-to-English label reference. */
export function EnTourSection({
  stepPrefix,
  labelsMeetHeading,
  glossaryHeading,
  glossaryIntro,
  steps,
  glossary,
}: {
  stepPrefix: string;
  labelsMeetHeading: string;
  glossaryHeading: string;
  glossaryIntro: string;
  steps: readonly EnTourStepItem[];
  glossary: readonly EnUzbekGloss[];
}) {
  return (
    <div className="flex flex-col gap-6">
      <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {steps.map((step) => (
          <li
            key={step.href}
            className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-card p-5 shadow-card"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <Badge tone="info">
                  {stepPrefix} 0{step.number}
                </Badge>
              </div>
              <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="text-sm leading-6 text-ink-muted">{step.description}</p>

              <div className="flex flex-col gap-1.5 rounded-[6px] border border-line bg-deep/75 p-3">
                <span className="font-mono text-[11px] uppercase tracking-wide text-ink-subtle">
                  {labelsMeetHeading}
                </span>
                <ul className="flex flex-wrap gap-1.5">
                  {step.labels.map((pair) => (
                    <li
                      key={`${pair.uz}-${pair.en}`}
                      className="inline-flex flex-wrap items-center gap-1 rounded-[4px] border border-line-strong bg-card px-2 py-1 text-xs"
                    >
                      <span lang="uz" className="font-semibold text-ink">
                        {pair.uz}
                      </span>
                      <span aria-hidden="true" className="text-ink-subtle">
                        =
                      </span>
                      <span className="text-ink-muted">{pair.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Link
              href={step.href}
              className={`group inline-flex min-h-11 items-center gap-1.5 self-start font-mono text-sm font-semibold text-accent hover:underline ${focusRing}`}
            >
              <span>{step.linkLabel}</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </li>
        ))}
      </ol>

      <div className="overflow-hidden rounded-lg border border-line bg-card shadow-card">
        <div className="border-b border-line bg-deep/70 px-5 py-3.5">
          <h3 className="font-display text-base font-bold text-ink">
            {glossaryHeading}
          </h3>
          <p className="mt-0.5 text-xs text-ink-muted">{glossaryIntro}</p>
        </div>
        <dl className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
          {glossary.map((item) => (
            <div
              key={`${item.uz}-${item.en}`}
              className="flex items-center justify-between gap-3 border-line px-5 py-3 sm:border-b sm:border-r"
            >
              <dt lang="uz" className="text-sm font-semibold text-ink">
                {item.uz}
              </dt>
              <dd className="text-right text-sm text-ink-muted">{item.en}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export interface EnSecurityItem {
  title: string;
  threat: string;
  action: string;
  why: string;
}

/** Section 6: Five verified security decisions (Threat / What was done / Why). */
export function EnSecurityGrid({
  threatLabel,
  actionLabel,
  whyLabel,
  items,
}: {
  threatLabel: string;
  actionLabel: string;
  whyLabel: string;
  items: readonly EnSecurityItem[];
}) {
  return (
    <ol className="flex flex-col gap-4">
      {items.map((item, idx) => (
        <li
          key={item.title}
          className="overflow-hidden rounded-lg border border-line bg-card shadow-card"
        >
          <div className="flex items-center gap-3 border-b border-line bg-deep/70 px-5 py-3.5">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[5px] border border-line-strong bg-card font-mono text-xs font-bold text-accent tabular-nums">
              0{idx + 1}
            </span>
            <Lock size={15} aria-hidden="true" className="shrink-0 text-ink-subtle" />
            <h3 className="font-display text-base font-bold leading-snug text-ink sm:text-lg">
              {item.title}
            </h3>
          </div>

          <dl className="grid grid-cols-1 divide-y divide-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            <div className="flex flex-col gap-1.5 p-4 sm:p-5">
              <dt className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-bad">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-bad" />
                {threatLabel}
              </dt>
              <dd className="text-sm leading-6 text-ink-muted">{item.threat}</dd>
            </div>

            <div className="flex flex-col gap-1.5 p-4 sm:p-5">
              <dt className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-accent">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                {actionLabel}
              </dt>
              <dd className="text-sm leading-6 text-ink-muted">{item.action}</dd>
            </div>

            <div className="flex flex-col gap-1.5 p-4 sm:p-5">
              <dt className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-ink">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-info" />
                {whyLabel}
              </dt>
              <dd className="text-sm leading-6 text-ink-muted">{item.why}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ol>
  );
}

/** Section 7: Architecture diagram + stack, verification, and AI disclosure rows. */
export function EnArchitectureSection({
  diagramLabel,
  diagram,
  rows,
}: {
  diagramLabel: string;
  diagram: ArchitectureDiagramLabels;
  rows: readonly { label: string; text: string }[];
}) {
  return (
    <div className="flex flex-col gap-5">
      <EnArchitectureDiagram ariaLabel={diagramLabel} labels={diagram} />

      <dl className="overflow-hidden rounded-lg border border-line bg-card shadow-card">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex flex-col gap-1.5 border-b border-line px-5 py-4 last:border-b-0 sm:flex-row sm:gap-6 sm:px-6"
          >
            <dt className="font-mono text-xs font-semibold uppercase tracking-wide text-accent sm:w-44 sm:shrink-0 sm:pt-1">
              {row.label}
            </dt>
            <dd className="max-w-[74ch] text-sm leading-6 text-ink-muted sm:text-[15px] sm:leading-7">
              {row.text}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export interface EnLimitItem {
  title: string;
  detail: string;
}

/** Section 8: Honest list of current limits and next steps. */
export function EnLimitsSection({ items }: { items: readonly EnLimitItem[] }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-card shadow-card">
      {items.map((item) => (
        <li key={item.title} className="flex items-start gap-3.5 px-5 py-4 sm:px-6">
          <AlertCircle
            size={18}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-warn"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h3 className="font-display text-base font-bold text-ink">{item.title}</h3>
            <p className="max-w-[72ch] text-sm leading-6 text-ink-muted">{item.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
