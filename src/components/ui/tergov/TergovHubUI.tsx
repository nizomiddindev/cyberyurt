import Link from "next/link";
import {
  ArrowRight,
  Clock,
  FileSearch,
  FolderOpen,
  HelpCircle,
  Radar,
  ShieldAlert,
} from "lucide-react";
import { OrgNetworkMap, TergovBannerArt, TergovShiftArt } from "@/components/ui/art/TergovArt";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { DifficultyMeter } from "@/components/ui/ChallengeLayout";
import type { NavbatShift, TergovCase, TergovDifficulty } from "@/lib/tergov/types";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export interface TergovHubLabels {
  title: string;
  eyebrow: string;
  intro: string;
  featuredBadge: string;
  featuredAction: string;
  shiftsHeading: string;
  shiftsIntro: string;
  casesHeading: string;
  casesIntro: string;
  openShift: string;
  openCase: string;
  alertsUnit: string;
  questionsUnit: string;
  filesUnit: string;
  minutesUnit: string;
  difficulty: Record<TergovDifficulty, string>;
}

/** Top /tergov hero banner with code-drawn SOC radar art and real computed stats. */
export function TergovPageBanner({
  eyebrow,
  title,
  intro,
  stats,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  stats: { value: string; label: string }[];
}) {
  return (
    <section className="animate-rise overflow-hidden rounded-lg border border-line-strong bg-card shadow-card">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_380px]">
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div className="flex flex-col gap-2.5">
            <span className="inline-flex items-center gap-2 self-start rounded-[4px] border border-accent/40 bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              <Radar size={14} aria-hidden="true" />
              {eyebrow}
            </span>
            <h1 className="font-display text-[32px] font-bold leading-tight tracking-tight text-ink sm:text-[38px]">
              {title}
            </h1>
            <p className="max-w-[64ch] text-base leading-7 text-ink-muted">
              {intro}
            </p>
          </div>

          <dl className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2">
                <dd className="font-display text-xl font-bold text-ink tabular-nums">
                  {stat.value}
                </dd>
                <dt className="text-sm text-ink-muted">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="hidden min-h-[210px] overflow-hidden border-l border-line bg-deep lg:block">
          <TergovBannerArt />
        </div>
      </div>
    </section>
  );
}

/** Big highlighted featured SOC shift card with live topology preview. */
export function FeaturedShiftCard({
  shift,
  labels,
}: {
  shift: NavbatShift;
  labels: TergovHubLabels;
}) {
  const firstAttack = shift.alerts.find((a) => a.verdict === "hujum") ?? shift.alerts[0];

  return (
    <section className="animate-rise overflow-hidden rounded-lg border border-accent/40 bg-card shadow-card">
      <div className="grid grid-cols-1 items-center gap-6 p-5 sm:p-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">
              <ShieldAlert size={13} aria-hidden="true" />
              <span>{labels.featuredBadge}</span>
            </Badge>
            <DifficultyMeter
              difficulty={shift.difficulty}
              label={labels.difficulty[shift.difficulty]}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <p className="font-mono text-xs text-ink-subtle">{shift.organisation}</p>
            <h2 className="font-display text-2xl font-bold leading-snug tracking-tight text-ink sm:text-[28px]">
              {shift.title}
            </h2>
            <p className="max-w-[62ch] text-base leading-7 text-ink-muted">
              {shift.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-muted tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <ShieldAlert size={14} aria-hidden="true" className="text-accent" />
              {shift.alerts.length} {labels.alertsUnit}
            </span>
            <span aria-hidden="true" className="text-ink-subtle">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} aria-hidden="true" className="text-ink-subtle" />
              ~{shift.estimatedMinutes} {labels.minutesUnit}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {shift.skills.map((skill) => (
              <Badge key={skill} tone="neutral">
                {skill}
              </Badge>
            ))}
          </div>

          <div className="pt-1">
            <LinkButton
              href={`/tergov/navbat/${shift.slug}`}
              variant="primary"
              size="lg"
            >
              <span>{labels.featuredAction}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </LinkButton>
          </div>
        </div>

        <div className="min-w-0">
          <OrgNetworkMap
            network={shift.network}
            activeNodeId={firstAttack?.assetNodeId}
            activeSeverity={firstAttack?.severity}
          />
        </div>
      </div>
    </section>
  );
}

/** SOC shift card grid. */
export function ShiftCardGrid({
  shifts,
  labels,
}: {
  shifts: NavbatShift[];
  labels: TergovHubLabels;
}) {
  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {shifts.map((shift) => (
        <li key={shift.slug} className="flex">
          <article className="flex w-full flex-col overflow-hidden rounded-lg border border-line bg-card shadow-card transition-colors hover:border-line-strong">
            <TergovShiftArt difficulty={shift.difficulty} />
            <div className="flex flex-1 flex-col justify-between gap-4 p-5">
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <DifficultyMeter
                    difficulty={shift.difficulty}
                    label={labels.difficulty[shift.difficulty]}
                  />
                  <span className="font-mono text-xs text-ink-subtle tabular-nums">
                    ~{shift.estimatedMinutes} {labels.minutesUnit}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold leading-snug text-ink">
                  {shift.title}
                </h3>
                <p className="font-mono text-xs text-ink-subtle">
                  {shift.organisation}
                </p>
                <p className="text-sm leading-6 text-ink-muted">{shift.summary}</p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {shift.skills.slice(0, 3).map((skill) => (
                    <Badge key={skill} tone="neutral">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-line pt-3.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink-muted tabular-nums">
                  <ShieldAlert size={14} aria-hidden="true" className="text-accent" />
                  {shift.alerts.length} {labels.alertsUnit}
                </span>
                <LinkButton
                  href={`/tergov/navbat/${shift.slug}`}
                  variant={shift.difficulty === "easy" ? "primary" : "info"}
                  size="sm"
                >
                  <span>{labels.openShift}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </LinkButton>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

/** Investigation case card grid (6 cases). */
export function CaseCardGrid({
  cases,
  labels,
}: {
  cases: TergovCase[];
  labels: TergovHubLabels;
}) {
  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {cases.map((item, idx) => (
        <li key={item.slug} className="flex">
          <Link
            href={`/tergov/ish/${item.slug}`}
            className={`group flex w-full flex-col justify-between gap-4 rounded-lg border border-line bg-card p-5 shadow-card transition-colors hover:border-line-strong hover:bg-card-hover ${focusRing}`}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-line-strong bg-deep px-2 py-0.5 font-mono text-xs font-semibold text-accent tabular-nums">
                  <FileSearch size={13} aria-hidden="true" />
                  ISH-0{idx + 1}
                </span>
                <DifficultyMeter
                  difficulty={item.difficulty}
                  label={labels.difficulty[item.difficulty]}
                />
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="font-display text-lg font-bold leading-snug text-ink group-hover:text-accent">
                  {item.title}
                </h3>
                <p className="font-mono text-xs text-ink-subtle">
                  {item.organisation}
                </p>
              </div>

              <p className="text-sm leading-6 text-ink-muted">{item.summary}</p>

              <div className="flex flex-wrap gap-1.5">
                {item.skills.map((skill) => (
                  <Badge key={skill} tone="neutral">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5 text-xs">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-ink-subtle tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <FolderOpen size={13} aria-hidden="true" />
                  {item.files.length} {labels.filesUnit}
                </span>
                <span className="inline-flex items-center gap-1">
                  <HelpCircle size={13} aria-hidden="true" />
                  {item.questions.length} {labels.questionsUnit}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={13} aria-hidden="true" />
                  ~{item.estimatedMinutes} {labels.minutesUnit}
                </span>
              </div>

              <span className="inline-flex items-center gap-1 font-semibold text-accent">
                <span>{labels.openCase}</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
