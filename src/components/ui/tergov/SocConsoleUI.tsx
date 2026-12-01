"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleDot,
  Clock,
  Info,
  Pause,
  Pin,
  Play,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { OrgNetworkMap } from "@/components/ui/art/TergovArt";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Button, LinkButton } from "@/components/ui/Button";
import {
  ATTACK_TYPES,
  RESPONSE_ACTIONS,
  type AlertEvaluation,
  type AlertSeverity,
  type AlertVerdict,
  type AttackTypeId,
  type NavbatShift,
  type ResponseActionId,
  type ShiftDecisionInput,
  type ShiftGradeKey,
  type ShiftReport,
  type SocAlert,
} from "@/lib/tergov/types";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export interface SocConsoleLabels {
  backToHub: string;
  alertsUnit: string;
  minutesUnit: string;
  severity: Record<AlertSeverity, string>;
  verdicts: Record<AlertVerdict, string>;
  attackTypes: Record<AttackTypeId, string>;
  actions: Record<ResponseActionId, string>;
  shift: {
    openingBadge: string;
    openingStart: string;
    openingHint: string;
    clockLabel: string;
    openLabel: string;
    handledLabel: string;
    accuracyLabel: string;
    pause: string;
    resume: string;
    queueTitle: string;
    queueKeyboard: string;
    queueEmptyOpen: string;
    incomingNotice: string;
    incomingRemaining: string;
    tabQueue: string;
    tabAlert: string;
    tabDecision: string;
    logsTitle: string;
    logsSearchPlaceholder: string;
    logsPinHint: string;
    matchesCount: string;
    pinnedCount: string;
    pinnedLabel: string;
    pinnedEmpty: string;
    contextTitle: string;
    networkMapTitle: string;
    networkAffected: string;
    decisionTitle: string;
    verdictPrompt: string;
    attackTypePrompt: string;
    actionPrompt: string;
    selectPlaceholder: string;
    submitDecision: string;
    alreadyHandled: string;
    nextAlert: string;
    finishShift: string;
    feedbackRight: string;
    feedbackWrong: string;
    feedbackExpected: string;
    feedbackExpectedAction: string;
    feedbackCluesTitle: string;
    feedbackClueFound: string;
    noAlertSelected: string;
    reportTitle: string;
    reportAccuracy: string;
    reportMissed: string;
    reportFalseAlarms: string;
    reportEvidence: string;
    reportAvgTime: string;
    secondsUnit: string;
    reportTimelineTitle: string;
    reportLessonsTitle: string;
    reportLessonsHint: string;
    reportNoWrongLessons: string;
    retryShift: string;
    grades: Record<ShiftGradeKey, string>;
  };
}

const SEVERITY_BAR: Record<AlertSeverity, string> = {
  kritik: "bg-bad",
  yuqori: "bg-bad/80",
  orta: "bg-warn",
  past: "bg-info",
};

const SEVERITY_TONE: Record<AlertSeverity, BadgeTone> = {
  kritik: "danger",
  yuqori: "danger",
  orta: "warn",
  past: "info",
};

function SeverityIcon({ severity }: { severity: AlertSeverity }) {
  switch (severity) {
    case "kritik":
      return <AlertOctagon size={13} aria-hidden="true" className="shrink-0" />;
    case "yuqori":
      return <AlertTriangle size={13} aria-hidden="true" className="shrink-0" />;
    case "orta":
      return <Info size={13} aria-hidden="true" className="shrink-0" />;
    case "past":
      return <CircleDot size={13} aria-hidden="true" className="shrink-0" />;
  }
}

/** Opening "Smena boshlandi" screen before the SOC timer starts. */
export function ShiftOpeningScreen({
  shift,
  labels,
  onStart,
}: {
  shift: NavbatShift;
  labels: SocConsoleLabels;
  onStart: () => void;
}) {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-8 sm:px-6">
      <div className="mb-4">
        <Link
          href="/tergov"
          className={`inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-accent ${focusRing}`}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{labels.backToHub}</span>
        </Link>
      </div>

      <section className="animate-rise overflow-hidden rounded-lg border border-accent/45 bg-card shadow-card">
        <div className="border-b border-line bg-header/70 px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge tone="accent">
              <ShieldAlert size={13} aria-hidden="true" />
              <span>{labels.shift.openingBadge}</span>
            </Badge>
            <span className="font-mono text-xs text-ink-muted tabular-nums">
              {shift.shiftStart} · {shift.alerts.length} {labels.alertsUnit} · ~{shift.estimatedMinutes}{" "}
              {labels.minutesUnit}
            </span>
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {shift.title}
          </h1>
          <p className="mt-1 font-mono text-xs text-ink-subtle">
            {shift.organisation} — {shift.roleTitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-3">
              <p className="text-base leading-7 text-ink-muted">{shift.briefing}</p>
              <div className="rounded-[6px] border border-line bg-deep/75 px-3.5 py-3 text-sm leading-6 text-ink-muted">
                {labels.shift.openingHint}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {shift.skills.map((skill) => (
                  <Badge key={skill} tone="neutral">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button variant="primary" size="lg" onClick={onStart}>
                <Play size={16} aria-hidden="true" />
                <span>{labels.shift.openingStart}</span>
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              {labels.shift.networkMapTitle}
            </span>
            <OrgNetworkMap network={shift.network} />
          </div>
        </div>
      </section>
    </main>
  );
}

/** Top operations telemetry strip inside the active SOC console. */
export function SocStatusStrip({
  shiftTitle,
  organisation,
  clockText,
  openCount,
  handledCount,
  totalCount,
  accuracyPercent,
  paused,
  onTogglePause,
  labels,
}: {
  shiftTitle: string;
  organisation: string;
  clockText: string;
  openCount: number;
  handledCount: number;
  totalCount: number;
  accuracyPercent: number | null;
  paused: boolean;
  onTogglePause: () => void;
  labels: SocConsoleLabels;
}) {
  return (
    <header className="shrink-0 border-b border-line bg-header/90 px-3 py-2 sm:px-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href="/tergov"
            aria-label={labels.backToHub}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] border border-line-strong bg-deep text-ink-muted transition-colors hover:border-accent hover:text-accent ${focusRing}`}
          >
            <ArrowLeft size={16} aria-hidden="true" />
          </Link>
          <div className="min-w-0">
            <h1 className="truncate font-display text-sm font-bold text-ink sm:text-base">
              {shiftTitle}
            </h1>
            <p className="truncate font-mono text-[11px] text-ink-subtle">
              {organisation}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-[5px] border border-line bg-deep px-2.5 py-1 font-mono text-xs tabular-nums">
            <Clock size={13} aria-hidden="true" className="text-accent" />
            <span className="text-ink-subtle hidden sm:inline">{labels.shift.clockLabel}:</span>
            <span className="font-semibold text-ink">{clockText}</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-[5px] border border-line bg-deep px-2.5 py-1 font-mono text-xs tabular-nums">
            <span className="text-ink-subtle">{labels.shift.openLabel}:</span>
            <span className={openCount > 0 ? "font-bold text-warn" : "font-bold text-ok"}>
              {openCount}
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-[5px] border border-line bg-deep px-2.5 py-1 font-mono text-xs tabular-nums">
            <span className="text-ink-subtle">{labels.shift.handledLabel}:</span>
            <span className="font-bold text-ink">
              {handledCount}/{totalCount}
            </span>
          </div>

          <div className="hidden items-center gap-1.5 rounded-[5px] border border-line bg-deep px-2.5 py-1 font-mono text-xs tabular-nums md:flex">
            <span className="text-ink-subtle">{labels.shift.accuracyLabel}:</span>
            <span className="font-bold text-accent">
              {accuracyPercent === null ? "—" : `${accuracyPercent}%`}
            </span>
          </div>

          <Button
            variant={paused ? "primary" : "secondary"}
            size="sm"
            onClick={onTogglePause}
            aria-pressed={paused}
          >
            {paused ? (
              <Play size={14} aria-hidden="true" />
            ) : (
              <Pause size={14} aria-hidden="true" />
            )}
            <span>{paused ? labels.shift.resume : labels.shift.pause}</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

/** Left pane: incoming alerts queue with severity bars, icons, and keyboard navigation. */
export function SocQueuePane({
  alerts,
  selectedId,
  highlightedIndex,
  evaluations,
  remainingToArrive,
  announcement,
  onSelect,
  onKeyDown,
  labels,
}: {
  alerts: SocAlert[];
  selectedId: string | null;
  highlightedIndex: number;
  evaluations: Record<string, AlertEvaluation>;
  remainingToArrive: number;
  announcement: string;
  onSelect: (id: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  labels: SocConsoleLabels;
}) {
  return (
    <section
      aria-label={labels.shift.queueTitle}
      className="flex min-h-0 flex-col border-line bg-deep/55 lg:border-r"
    >
      <div className="shrink-0 border-b border-line bg-card/60 px-3.5 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-sm font-bold text-ink">
            {labels.shift.queueTitle}
          </h2>
          {remainingToArrive > 0 ? (
            <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
              +{remainingToArrive}
            </span>
          ) : null}
        </div>
        <p className="mt-0.5 hidden font-mono text-[11px] text-ink-subtle lg:block">
          {labels.shift.queueKeyboard}
        </p>
      </div>

      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      <div
        role="listbox"
        tabIndex={0}
        aria-label={labels.shift.queueTitle}
        onKeyDown={onKeyDown}
        className={`flex-1 overflow-y-auto p-2 ${focusRing}`}
      >
        <ul className="flex flex-col gap-1.5">
          {alerts.map((alert, idx) => {
            const evaluation = evaluations[alert.id];
            const isSelected = alert.id === selectedId;
            const isFocused = idx === highlightedIndex;

            return (
              <li key={alert.id} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => onSelect(alert.id)}
                  className={`relative flex w-full cursor-pointer items-stretch overflow-hidden rounded-[6px] border text-left transition-colors ${focusRing} ${
                    isSelected
                      ? "border-accent bg-card-hover"
                      : isFocused
                        ? "border-line-strong bg-card"
                        : "border-line bg-card/75 hover:border-line-strong hover:bg-card"
                  } ${evaluation ? "opacity-80" : ""}`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-1.5 shrink-0 ${
                      evaluation
                        ? evaluation.overallCorrect
                          ? "bg-ok"
                          : "bg-bad"
                        : SEVERITY_BAR[alert.severity]
                    }`}
                  />
                  <span className="flex min-w-0 flex-1 flex-col gap-1 px-3 py-2.5">
                    <span className="flex items-center justify-between gap-2">
                      <Badge tone={SEVERITY_TONE[alert.severity]}>
                        <SeverityIcon severity={alert.severity} />
                        <span>{labels.severity[alert.severity]}</span>
                      </Badge>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-subtle tabular-nums">
                        {evaluation ? (
                          evaluation.overallCorrect ? (
                            <CheckCircle2
                              size={14}
                              aria-label={labels.shift.feedbackRight}
                              className="text-ok"
                            />
                          ) : (
                            <XCircle
                              size={14}
                              aria-label={labels.shift.feedbackWrong}
                              className="text-bad"
                            />
                          )
                        ) : null}
                        <span>{alert.time}</span>
                      </span>
                    </span>
                    <span className="line-clamp-2 text-sm font-semibold leading-snug text-ink">
                      {alert.title}
                    </span>
                    <span className="truncate font-mono text-[11px] text-ink-subtle">
                      {alert.source} · {alert.asset}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Center pane: alert overview, pulsing network map, searchable pinnable logs, and context tabs. */
export function SocAlertPane({
  shift,
  alert,
  searchQuery,
  matchingLineNumbers,
  totalMatches,
  pinnedLines,
  evaluation,
  handledNodeIds,
  onSearchChange,
  onTogglePin,
  labels,
}: {
  shift: NavbatShift;
  alert: SocAlert | null;
  searchQuery: string;
  matchingLineNumbers: number[];
  totalMatches: number;
  pinnedLines: number[];
  evaluation?: AlertEvaluation;
  handledNodeIds: string[];
  onSearchChange: (value: string) => void;
  onTogglePin: (lineNumber: number) => void;
  labels: SocConsoleLabels;
}) {
  const [activeTabId, setActiveTabId] = useState<string>("");

  if (!alert) {
    return (
      <section className="flex flex-1 items-center justify-center p-6 text-center text-sm text-ink-muted">
        {labels.shift.noAlertSelected}
      </section>
    );
  }

  const effectiveTab =
    alert.contextTabs.find((tab) => tab.id === activeTabId) ??
    alert.contextTabs[0];
  const pinnedSet = new Set(pinnedLines);
  const clueSet = new Set(evaluation ? alert.clueLines : []);
  const matchingSet = new Set(matchingLineNumbers);

  return (
    <section
      aria-label={alert.title}
      className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-page"
    >
      <div className="flex flex-col gap-4 p-3.5 sm:p-5">
        {/* Alert summary header */}
        <div className="rounded-lg border border-line bg-card p-4 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={SEVERITY_TONE[alert.severity]}>
                <SeverityIcon severity={alert.severity} />
                <span>{labels.severity[alert.severity]}</span>
              </Badge>
              <Badge tone="neutral">{alert.source}</Badge>
              <span className="font-mono text-xs text-ink-subtle tabular-nums">
                {alert.time}
              </span>
            </div>
            <span className="font-mono text-xs text-accent">{alert.asset}</span>
          </div>

          <h2 className="mt-2.5 font-display text-lg font-bold leading-snug text-ink sm:text-xl">
            {alert.title}
          </h2>
          <p className="mt-1.5 text-sm leading-6 text-ink-muted">
            {alert.description}
          </p>
        </div>

        {/* Raw log viewer with search + click-to-pin */}
        <div className="overflow-hidden rounded-lg border border-line bg-card shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-deep/70 px-3.5 py-2.5">
            <div>
              <h3 className="font-display text-sm font-bold text-ink">
                {labels.shift.logsTitle}
              </h3>
              <p className="text-xs text-ink-subtle">{labels.shift.logsPinHint}</p>
            </div>
            <div className="flex items-center gap-2">
              {pinnedLines.length > 0 ? (
                <Badge tone="accent">
                  <Pin size={12} aria-hidden="true" />
                  <span>
                    {pinnedLines.length} {labels.shift.pinnedCount}
                  </span>
                </Badge>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-b border-line bg-deep/40 px-3 py-2">
            <div className="relative flex min-w-0 flex-1 items-center">
              <Search
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 text-ink-subtle"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={labels.shift.logsSearchPlaceholder}
                aria-label={labels.shift.logsSearchPlaceholder}
                className={`min-h-10 sm:min-h-8 w-full rounded-[5px] border border-line-strong bg-terminal pl-8 pr-3 font-mono text-xs text-ink placeholder:text-ink-subtle ${focusRing}`}
              />
            </div>
            {searchQuery.trim() ? (
              <span className="font-mono text-xs text-accent tabular-nums">
                {totalMatches} {labels.shift.matchesCount}
              </span>
            ) : null}
          </div>

          <div className="overflow-x-auto bg-terminal p-2 font-mono text-xs leading-5">
            <ol className="flex flex-col gap-0.5">
              {alert.logs.map((line, idx) => {
                const lineNum = idx + 1;
                if (searchQuery.trim() && !matchingSet.has(lineNum)) {
                  return null;
                }
                const isPinned = pinnedSet.has(lineNum);
                const isClue = clueSet.has(lineNum);

                return (
                  <li key={lineNum}>
                    <button
                      type="button"
                      onClick={() => onTogglePin(lineNum)}
                      aria-pressed={isPinned}
                      className={`group flex w-full cursor-pointer items-start gap-2.5 rounded-[4px] border px-2 py-1.5 text-left transition-colors ${focusRing} ${
                        isClue
                          ? "border-ok/60 bg-ok-soft text-ink"
                          : isPinned
                            ? "border-accent/60 bg-accent-soft text-ink"
                            : "border-transparent text-ink-muted hover:bg-card/60 hover:text-ink"
                      }`}
                    >
                      <span className="w-6 shrink-0 select-none text-right text-ink-subtle tabular-nums">
                        {lineNum}
                      </span>
                      <span className="mt-0.5 shrink-0">
                        <Pin
                          size={12}
                          aria-hidden="true"
                          className={
                            isPinned || isClue
                              ? "text-accent"
                              : "text-ink-subtle opacity-40 group-hover:opacity-100"
                          }
                        />
                      </span>
                      <span className="min-w-0 flex-1 break-all whitespace-pre-wrap">
                        {line}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Context tabs + Organisation Network Map */}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <div className="overflow-hidden rounded-lg border border-line bg-card shadow-card">
            <div className="border-b border-line bg-deep/60 px-3.5 py-2.5">
              <h3 className="font-display text-sm font-bold text-ink">
                {labels.shift.contextTitle}
              </h3>
              <div
                role="tablist"
                aria-label={labels.shift.contextTitle}
                className="mt-2 flex flex-wrap gap-1.5"
              >
                {alert.contextTabs.map((tab) => {
                  const selected = tab.id === effectiveTab?.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`min-h-9 sm:min-h-8 cursor-pointer rounded-[4px] border px-2.5 py-1 text-xs font-semibold transition-colors ${focusRing} ${
                        selected
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-line bg-deep text-ink-muted hover:text-ink"
                      }`}
                    >
                      {tab.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {effectiveTab ? (
              <dl role="tabpanel" className="divide-y divide-line p-3.5">
                {effectiveTab.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-0.5 py-2 first:pt-0 last:pb-0"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-subtle">
                      {item.label}
                    </dt>
                    <dd
                      className={`text-sm font-semibold ${
                        item.tone === "bad"
                          ? "text-bad"
                          : item.tone === "warn"
                            ? "text-warn"
                            : item.tone === "ok"
                              ? "text-ok"
                              : "text-ink"
                      }`}
                    >
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>

          <div className="flex flex-col gap-2 rounded-lg border border-line bg-card p-3.5 shadow-card">
            <h3 className="font-display text-sm font-bold text-ink">
              {labels.shift.networkMapTitle}
            </h3>
            <OrgNetworkMap
              network={shift.network}
              activeNodeId={alert.assetNodeId}
              activeSeverity={alert.severity}
              handledNodeIds={handledNodeIds}
              affectedLabel={labels.shift.networkAffected}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Right pane: analyst verdict, attack type, action selector, pinned evidence, and immediate feedback. */
export function SocDecisionPane({
  alert,
  verdict,
  attackType,
  action,
  pinnedLines,
  evaluation,
  canFinishShift,
  hasNextOpen,
  onChangeVerdict,
  onChangeAttackType,
  onChangeAction,
  onSubmit,
  onNextAlert,
  onFinishShift,
  labels,
}: {
  alert: SocAlert | null;
  verdict: AlertVerdict | null;
  attackType: AttackTypeId | "";
  action: ResponseActionId | "";
  pinnedLines: number[];
  evaluation?: AlertEvaluation;
  canFinishShift: boolean;
  hasNextOpen: boolean;
  onChangeVerdict: (v: AlertVerdict) => void;
  onChangeAttackType: (t: AttackTypeId) => void;
  onChangeAction: (a: ResponseActionId) => void;
  onSubmit: () => void;
  onNextAlert: () => void;
  onFinishShift: () => void;
  labels: SocConsoleLabels;
}) {
  if (!alert) {
    return (
      <aside className="flex flex-col items-center justify-center border-line bg-card/50 p-5 text-center text-sm text-ink-muted lg:border-l">
        {labels.shift.noAlertSelected}
      </aside>
    );
  }

  const canSubmit =
    !evaluation &&
    (verdict === "yolgon" ||
      (verdict === "hujum" && Boolean(attackType) && Boolean(action)));

  return (
    <aside
      aria-label={labels.shift.decisionTitle}
      className="flex min-h-0 flex-col border-line bg-card/55 lg:border-l"
    >
      <div className="shrink-0 border-b border-line bg-card px-4 py-2.5">
        <h2 className="font-display text-sm font-bold text-ink">
          {labels.shift.decisionTitle}
        </h2>
      </div>

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
        {/* Pinned evidence preview */}
        <div className="rounded-[6px] border border-line bg-deep/75 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink">
              <Pin size={13} aria-hidden="true" className="text-accent" />
              {labels.shift.pinnedLabel}
            </span>
            <span className="font-mono text-xs text-ink-subtle tabular-nums">
              {pinnedLines.length}
            </span>
          </div>
          {pinnedLines.length === 0 ? (
            <p className="mt-1.5 text-xs leading-5 text-ink-subtle">
              {labels.shift.pinnedEmpty}
            </p>
          ) : (
            <ul className="mt-2 flex flex-col gap-1 font-mono text-[11px] text-ink-muted">
              {pinnedLines.map((ln) => (
                <li
                  key={ln}
                  className="truncate rounded-[4px] border border-accent/30 bg-terminal px-2 py-1"
                >
                  <span className="mr-1.5 text-accent">#{ln}</span>
                  <span>{alert.logs[ln - 1]}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Verdict selector */}
        <fieldset disabled={Boolean(evaluation)} className="flex flex-col gap-2">
          <legend className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {labels.shift.verdictPrompt}
          </legend>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onChangeVerdict("hujum")}
              aria-pressed={verdict === "hujum"}
              className={`flex min-h-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-[6px] border px-3 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed ${focusRing} ${
                verdict === "hujum"
                  ? "border-bad bg-bad-soft text-bad"
                  : "border-line-strong bg-deep text-ink hover:border-bad/60"
              }`}
            >
              <ShieldAlert size={16} aria-hidden="true" />
              <span>{labels.verdicts.hujum}</span>
            </button>

            <button
              type="button"
              onClick={() => onChangeVerdict("yolgon")}
              aria-pressed={verdict === "yolgon"}
              className={`flex min-h-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-[6px] border px-3 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed ${focusRing} ${
                verdict === "yolgon"
                  ? "border-ok bg-ok-soft text-ok"
                  : "border-line-strong bg-deep text-ink hover:border-ok/60"
              }`}
            >
              <ShieldCheck size={16} aria-hidden="true" />
              <span>{labels.verdicts.yolgon}</span>
            </button>
          </div>
        </fieldset>

        {/* Conditional attack type & action selectors */}
        {verdict === "hujum" ? (
          <>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="soc-attack-type"
                className="text-xs font-semibold uppercase tracking-wide text-ink-muted"
              >
                {labels.shift.attackTypePrompt}
              </label>
              <select
                id="soc-attack-type"
                disabled={Boolean(evaluation)}
                value={attackType}
                onChange={(e) => onChangeAttackType(e.target.value as AttackTypeId)}
                className={`min-h-11 sm:min-h-9 w-full rounded-[5px] border border-line-strong bg-deep px-3 py-1.5 text-sm text-ink disabled:opacity-60 ${focusRing}`}
              >
                <option value="">{labels.shift.selectPlaceholder}</option>
                {ATTACK_TYPES.map((typeId) => (
                  <option key={typeId} value={typeId}>
                    {labels.attackTypes[typeId]}
                  </option>
                ))}
              </select>
            </div>

            <fieldset disabled={Boolean(evaluation)} className="flex flex-col gap-1.5">
              <legend className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                {labels.shift.actionPrompt}
              </legend>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
                {RESPONSE_ACTIONS.map((actId) => {
                  const selected = action === actId;
                  return (
                    <button
                      key={actId}
                      type="button"
                      onClick={() => onChangeAction(actId)}
                      aria-pressed={selected}
                      className={`min-h-10 sm:min-h-8 cursor-pointer rounded-[5px] border px-3 py-1.5 text-left text-xs font-semibold transition-colors disabled:cursor-not-allowed ${focusRing} ${
                        selected
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-line bg-deep text-ink-muted hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      {labels.actions[actId]}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </>
        ) : null}

        {!evaluation ? (
          <Button
            variant="primary"
            size="md"
            fullWidth
            disabled={!canSubmit}
            onClick={onSubmit}
          >
            {labels.shift.submitDecision}
          </Button>
        ) : null}

        {/* Immediate feedback panel */}
        <div aria-live="polite">
          {evaluation ? (
            <div
              className={`animate-rise flex flex-col gap-3 rounded-lg border p-3.5 ${
                evaluation.overallCorrect
                  ? "border-ok/50 bg-ok-soft"
                  : "border-bad/50 bg-bad-soft"
              }`}
            >
              <div className="flex items-center gap-2">
                {evaluation.overallCorrect ? (
                  <CheckCircle2 size={18} aria-hidden="true" className="shrink-0 text-ok" />
                ) : (
                  <XCircle size={18} aria-hidden="true" className="shrink-0 text-bad" />
                )}
                <span className="font-display text-sm font-bold text-ink">
                  {evaluation.overallCorrect
                    ? labels.shift.feedbackRight
                    : labels.shift.feedbackWrong}
                </span>
              </div>

              <div className="flex flex-col gap-1 text-xs text-ink">
                <div>
                  <span className="text-ink-muted">{labels.shift.feedbackExpected}: </span>
                  <span className="font-semibold">
                    {labels.verdicts[alert.verdict]}
                    {alert.attackType ? ` — ${labels.attackTypes[alert.attackType]}` : ""}
                  </span>
                </div>
                {alert.bestAction ? (
                  <div>
                    <span className="text-ink-muted">
                      {labels.shift.feedbackExpectedAction}:{" "}
                    </span>
                    <span className="font-semibold">
                      {labels.actions[alert.bestAction]}
                    </span>
                  </div>
                ) : null}
                <div>
                  <span className="text-ink-muted">{labels.shift.feedbackClueFound}: </span>
                  <span className="font-mono font-semibold tabular-nums">
                    {evaluation.matchedClues.length}/{alert.clueLines.length}
                  </span>
                </div>
              </div>

              <div className="rounded-[5px] border border-line bg-terminal/90 p-2.5 font-mono text-[11px] text-ink-muted">
                <div className="mb-1 font-sans text-[11px] font-semibold text-ok">
                  {labels.shift.feedbackCluesTitle}:
                </div>
                {alert.clueLines.map((ln) => (
                  <div key={ln} className="break-all py-0.5">
                    <span className="mr-1.5 text-ok">#{ln}</span>
                    <span>{alert.logs[ln - 1]}</span>
                  </div>
                ))}
              </div>

              <p className="text-sm leading-6 text-ink">{alert.explanation}</p>

              <div className="flex flex-col gap-2 pt-1">
                {canFinishShift ? (
                  <Button variant="primary" fullWidth onClick={onFinishShift}>
                    <span>{labels.shift.finishShift}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Button>
                ) : hasNextOpen ? (
                  <Button variant="info" fullWidth onClick={onNextAlert}>
                    <span>{labels.shift.nextAlert}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Button>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </aside>
  );
}

/** End-of-shift "Navbat hisoboti" report with KPIs, incident timeline, and lesson links. */
export function ShiftReportView({
  shift,
  report,
  lessonTitles,
  onRetry,
  labels,
}: {
  shift: NavbatShift;
  report: ShiftReport;
  lessonTitles: Record<string, string>;
  onRetry: () => void;
  labels: SocConsoleLabels;
}) {
  const gradeTone: BadgeTone =
    report.gradeKey === "excellent"
      ? "success"
      : report.gradeKey === "solid"
        ? "accent"
        : report.gradeKey === "developing"
          ? "warn"
          : "danger";

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/tergov"
          className={`inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-accent ${focusRing}`}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{labels.backToHub}</span>
        </Link>
        <Button variant="primary" onClick={onRetry}>
          <RotateCcw size={15} aria-hidden="true" />
          <span>{labels.shift.retryShift}</span>
        </Button>
      </div>

      {/* Header + Grade in words */}
      <section className="animate-rise rounded-lg border border-line-strong bg-card p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
              {labels.shift.reportTitle} · {shift.organisation}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {shift.title}
            </h1>
          </div>
          <Badge tone={gradeTone}>{labels.shift.grades[report.gradeKey]}</Badge>
        </div>

        {/* 5 KPI tiles */}
        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <div className="rounded-[6px] border border-line bg-deep p-3.5">
            <dt className="text-xs text-ink-muted">{labels.shift.reportAccuracy}</dt>
            <dd className="mt-1 font-display text-2xl font-bold text-accent tabular-nums">
              {report.accuracyPercent}%
            </dd>
          </div>
          <div className="rounded-[6px] border border-line bg-deep p-3.5">
            <dt className="text-xs text-ink-muted">{labels.shift.reportMissed}</dt>
            <dd
              className={`mt-1 font-display text-2xl font-bold tabular-nums ${
                report.missedAttacks > 0 ? "text-bad" : "text-ok"
              }`}
            >
              {report.missedAttacks}
            </dd>
          </div>
          <div className="rounded-[6px] border border-line bg-deep p-3.5">
            <dt className="text-xs text-ink-muted">{labels.shift.reportFalseAlarms}</dt>
            <dd
              className={`mt-1 font-display text-2xl font-bold tabular-nums ${
                report.falseAlarms > 0 ? "text-warn" : "text-ok"
              }`}
            >
              {report.falseAlarms}
            </dd>
          </div>
          <div className="rounded-[6px] border border-line bg-deep p-3.5">
            <dt className="text-xs text-ink-muted">{labels.shift.reportEvidence}</dt>
            <dd className="mt-1 font-display text-2xl font-bold text-ink tabular-nums">
              {report.evidenceFound}/{report.totalEvidence}
            </dd>
          </div>
          <div className="col-span-2 rounded-[6px] border border-line bg-deep p-3.5 sm:col-span-1">
            <dt className="text-xs text-ink-muted">{labels.shift.reportAvgTime}</dt>
            <dd className="mt-1 font-display text-2xl font-bold text-ink tabular-nums">
              {report.averageDecisionSeconds} {labels.shift.secondsUnit}
            </dd>
          </div>
        </dl>
      </section>

      {/* Recommended CyberYurt lessons for wrong answers */}
      <section className="rounded-lg border border-line bg-card p-5 shadow-card sm:p-6">
        <h2 className="font-display text-lg font-bold text-ink">
          {labels.shift.reportLessonsTitle}
        </h2>
        {report.wrongLessonIds.length === 0 ? (
          <p className="mt-2 text-sm text-ok">{labels.shift.reportNoWrongLessons}</p>
        ) : (
          <>
            <p className="mt-1 text-sm text-ink-muted">
              {labels.shift.reportLessonsHint}
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {report.wrongLessonIds.map((lessonId) => (
                <li key={lessonId}>
                  <Link
                    href={`/darslar/${lessonId}`}
                    className={`flex min-h-12 items-center justify-between gap-3 rounded-[6px] border border-line-strong bg-deep px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent ${focusRing}`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <BookOpen size={16} aria-hidden="true" className="text-accent" />
                      <span>{lessonTitles[lessonId] ?? lessonId}</span>
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      {/* Chronological timeline of what really happened */}
      <section className="rounded-lg border border-line bg-card p-5 shadow-card sm:p-6">
        <h2 className="font-display text-lg font-bold text-ink">
          {labels.shift.reportTimelineTitle}
        </h2>
        <ol className="mt-4 flex flex-col gap-3">
          {report.timeline.map((row) => (
            <li
              key={row.alertId}
              className="flex flex-col gap-1.5 rounded-[6px] border border-line bg-deep/75 p-3.5 sm:flex-row sm:items-start sm:gap-4"
            >
              <div className="flex shrink-0 items-center gap-2 sm:w-44">
                <span className="font-mono text-xs font-bold text-accent tabular-nums">
                  {row.time}
                </span>
                <Badge tone={row.verdict === "hujum" ? "danger" : "success"}>
                  {labels.verdicts[row.verdict]}
                </Badge>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  {row.wasCorrect ? (
                    <CheckCircle2 size={15} aria-hidden="true" className="shrink-0 text-ok" />
                  ) : (
                    <XCircle size={15} aria-hidden="true" className="shrink-0 text-bad" />
                  )}
                  <span className="font-semibold text-ink">{row.title}</span>
                </div>
                <p className="mt-1 text-sm text-ink-muted">{row.timelineNote}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="flex flex-wrap items-center justify-end gap-3 pb-4">
        <LinkButton href="/tergov" variant="secondary">
          {labels.backToHub}
        </LinkButton>
        <Button variant="primary" onClick={onRetry}>
          <RotateCcw size={15} aria-hidden="true" />
          <span>{labels.shift.retryShift}</span>
        </Button>
      </div>
    </main>
  );
}

/** Mobile 3-tab switcher + sticky decision footer bar for phones (<1024px). */
export function SocMobileTabs({
  activeTab,
  openCount,
  onSelectTab,
  stickyAction,
  labels,
}: {
  activeTab: "queue" | "alert" | "decision";
  openCount: number;
  onSelectTab: (tab: "queue" | "alert" | "decision") => void;
  stickyAction?: ReactNode;
  labels: SocConsoleLabels;
}) {
  return (
    <>
      <div
        role="tablist"
        aria-label={labels.shift.queueTitle}
        className="grid shrink-0 grid-cols-3 border-b border-line bg-card lg:hidden"
      >
        {(
          [
            ["queue", `${labels.shift.tabQueue} (${openCount})`],
            ["alert", labels.shift.tabAlert],
            ["decision", labels.shift.tabDecision],
          ] as const
        ).map(([id, text]) => {
          const selected = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onSelectTab(id)}
              className={`min-h-11 cursor-pointer border-b-2 px-2 text-xs font-semibold transition-colors ${focusRing} ${
                selected
                  ? "border-accent bg-deep/50 text-accent"
                  : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              {text}
            </button>
          );
        })}
      </div>

      {stickyAction ? (
        <div className="fixed inset-x-0 bottom-[var(--bottom-nav-h)] z-20 border-t border-line-strong bg-header/95 px-3 py-2 backdrop-blur lg:hidden">
          {stickyAction}
        </div>
      ) : null}
    </>
  );
}

export type { ShiftDecisionInput };
