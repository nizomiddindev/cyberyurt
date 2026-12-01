import type { KeyboardEvent } from "react";
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  CircleDot,
  Info,
  Pin,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Button, LinkButton } from "@/components/ui/Button";
import type { EnSocAlert } from "@/lib/en/alerts";
import type { AlertSeverity, AlertVerdict } from "@/lib/tergov/types";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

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

export interface MiniAlertResult {
  chosenVerdict: AlertVerdict;
  isCorrect: boolean;
  matchedClues: number[];
}

export interface EnMiniSocLabels {
  shiftTag: string;
  progressLabel: string;
  queueTitle: string;
  queueKeyboardHint: string;
  logsTitle: string;
  logsPinHint: string;
  pinnedBadge: string;
  evidenceTag: string;
  contextTitle: string;
  decisionTitle: string;
  decisionPrompt: string;
  realAttack: string;
  falseAlarm: string;
  severity: Record<AlertSeverity, string>;
  verdictLabel: Record<AlertVerdict, string>;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  expectedPrefix: string;
  pinnedEvidenceSummary: string;
  takeawayLabel: string;
  nextAlert: string;
  viewSummary: string;
  summaryTitle: string;
  summaryScore: string;
  summaryEvidence: string;
  summaryNote: string;
  openFullSimulator: string;
  openThisShift: string;
  tryAgain: string;
}

export interface EnMiniSocUIProps {
  alerts: readonly EnSocAlert[];
  selectedId: string;
  activeContextTabId: string;
  pinnedByAlert: Readonly<Record<string, readonly number[]>>;
  resultsByAlert: Readonly<Record<string, MiniAlertResult>>;
  showSummary: boolean;
  liveAnnouncement: string;
  labels: EnMiniSocLabels;
  onSelectAlert: (id: string) => void;
  onQueueKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
  onSelectContextTab: (tabId: string) => void;
  onTogglePin: (lineNumber: number) => void;
  onChooseVerdict: (verdict: AlertVerdict) => void;
  onNextAlert: () => void;
  onShowSummary: () => void;
  onReset: () => void;
}

function interpolate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in values ? String(values[key]) : `{${key}}`,
  );
}

/** Visual presentation of the 3-alert interactive English SOC console on /en. */
export function EnMiniSocUI({
  alerts,
  selectedId,
  activeContextTabId,
  pinnedByAlert,
  resultsByAlert,
  showSummary,
  liveAnnouncement,
  labels,
  onSelectAlert,
  onQueueKeyDown,
  onSelectContextTab,
  onTogglePin,
  onChooseVerdict,
  onNextAlert,
  onShowSummary,
  onReset,
}: EnMiniSocUIProps) {
  const current = alerts.find((a) => a.id === selectedId) ?? alerts[0];
  const answeredCount = Object.keys(resultsByAlert).length;
  const allAnswered = answeredCount === alerts.length;
  const currentResult = current ? resultsByAlert[current.id] : undefined;
  const currentPins = current ? (pinnedByAlert[current.id] ?? []) : [];
  const pinnedSet = new Set(currentPins);
  const clueSet = new Set(currentResult && current ? current.clueLines : []);

  const effectiveTab =
    current?.contextTabs.find((t) => t.id === activeContextTabId) ??
    current?.contextTabs[0];

  const correctTotal = alerts.filter((a) => resultsByAlert[a.id]?.isCorrect).length;
  const totalClues = alerts.reduce((sum, a) => sum + a.clueLines.length, 0);
  const matchedCluesTotal = alerts.reduce(
    (sum, a) => sum + (resultsByAlert[a.id]?.matchedClues.length ?? 0),
    0,
  );
  const hasNextUnanswered = alerts.some((a) => !resultsByAlert[a.id]);

  return (
    <div className="overflow-hidden rounded-lg border border-line-strong bg-card shadow-card">
      {/* Top telemetry bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-header/85 px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge tone="accent">
            <ShieldAlert size={13} aria-hidden="true" />
            <span>{labels.shiftTag}</span>
          </Badge>
          <span className="font-mono text-xs text-ink-muted tabular-nums">
            {labels.progressLabel}: {answeredCount}/{alerts.length}
          </span>
        </div>

        {answeredCount > 0 ? (
          <Button variant="ghost" size="sm" onClick={onReset}>
            <RotateCcw size={14} aria-hidden="true" />
            <span>{labels.tryAgain}</span>
          </Button>
        ) : null}
      </div>

      {/* Screen-reader live region */}
      <div aria-live="polite" className="sr-only">
        {liveAnnouncement}
      </div>

      {/* Main 2-pane console */}
      <div className="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)]">
        {/* Queue pane */}
        <div className="border-b border-line bg-deep/60 p-3 lg:border-b-0 lg:border-r">
          <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
            <h3 className="font-display text-sm font-bold text-ink">
              {labels.queueTitle}
            </h3>
            <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
              {alerts.length}
            </span>
          </div>
          <p className="mb-2.5 hidden px-1 font-mono text-[11px] text-ink-subtle lg:block">
            {labels.queueKeyboardHint}
          </p>

          <div
            role="listbox"
            tabIndex={0}
            aria-label={labels.queueTitle}
            onKeyDown={onQueueKeyDown}
            className={`rounded-[6px] ${focusRing}`}
          >
            <ul className="flex flex-col gap-2">
              {alerts.map((alert) => {
                const res = resultsByAlert[alert.id];
                const isSelected = !showSummary && alert.id === current?.id;
                return (
                  <li key={alert.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => onSelectAlert(alert.id)}
                      className={`relative flex min-h-11 w-full cursor-pointer items-stretch overflow-hidden rounded-[6px] border text-left transition-colors ${focusRing} ${
                        isSelected
                          ? "border-accent bg-card-hover"
                          : "border-line bg-card/85 hover:border-line-strong hover:bg-card"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1.5 shrink-0 ${
                          res
                            ? res.isCorrect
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
                            {res ? (
                              res.isCorrect ? (
                                <CheckCircle2
                                  size={14}
                                  aria-label={labels.feedbackCorrect}
                                  className="text-ok"
                                />
                              ) : (
                                <XCircle
                                  size={14}
                                  aria-label={labels.feedbackIncorrect}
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

          {allAnswered ? (
            <div className="mt-3 border-t border-line pt-3">
              <Button
                variant={showSummary ? "primary" : "secondary"}
                size="sm"
                fullWidth
                onClick={onShowSummary}
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>{labels.viewSummary}</span>
              </Button>
            </div>
          ) : null}
        </div>

        {/* Right detail or summary pane */}
        <div className="min-w-0 bg-page p-4 sm:p-5">
          {showSummary && allAnswered ? (
            <div
              role="status"
              aria-live="polite"
              className="animate-rise flex flex-col gap-5 rounded-lg border border-accent/45 bg-card p-5 shadow-card sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Badge tone="accent">
                  <CheckCircle2 size={13} aria-hidden="true" />
                  <span>{labels.summaryTitle}</span>
                </Badge>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {interpolate(labels.summaryEvidence, {
                    matched: matchedCluesTotal,
                    total: totalClues,
                  })}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-ink">
                  {interpolate(labels.summaryScore, {
                    correct: correctTotal,
                    total: alerts.length,
                  })}
                </h3>
                <p className="mt-2 max-w-[66ch] text-sm leading-6 text-ink-muted">
                  {labels.summaryNote}
                </p>
              </div>

              <ul className="divide-y divide-line overflow-hidden rounded-[6px] border border-line bg-deep/75">
                {alerts.map((alert) => {
                  const res = resultsByAlert[alert.id];
                  return (
                    <li key={alert.id}>
                      <button
                        type="button"
                        onClick={() => onSelectAlert(alert.id)}
                        className={`flex min-h-11 w-full cursor-pointer flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-left transition-colors hover:bg-card ${focusRing}`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          {res?.isCorrect ? (
                            <CheckCircle2
                              size={16}
                              aria-label={labels.feedbackCorrect}
                              className="shrink-0 text-ok"
                            />
                          ) : (
                            <XCircle
                              size={16}
                              aria-label={labels.feedbackIncorrect}
                              className="shrink-0 text-bad"
                            />
                          )}
                          <span className="truncate text-sm font-semibold text-ink">
                            {alert.title}
                          </span>
                        </span>
                        <Badge tone={alert.verdict === "hujum" ? "danger" : "success"}>
                          {labels.verdictLabel[alert.verdict]}
                        </Badge>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <LinkButton href="/tergov/navbat/maktab-tarmogi" variant="primary">
                  <span>{labels.openThisShift}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </LinkButton>
                <LinkButton href="/tergov" variant="secondary">
                  <span>{labels.openFullSimulator}</span>
                </LinkButton>
                <Button variant="ghost" onClick={onReset}>
                  <RotateCcw size={15} aria-hidden="true" />
                  <span>{labels.tryAgain}</span>
                </Button>
              </div>
            </div>
          ) : current ? (
            <div className="flex flex-col gap-4">
              {/* Alert summary card */}
              <div className="rounded-lg border border-line bg-card p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={SEVERITY_TONE[current.severity]}>
                      <SeverityIcon severity={current.severity} />
                      <span>{labels.severity[current.severity]}</span>
                    </Badge>
                    <Badge tone="neutral">{current.source}</Badge>
                    <span className="font-mono text-xs text-ink-subtle tabular-nums">
                      {current.time}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-accent">{current.asset}</span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-ink sm:text-xl">
                  {current.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-muted">
                  {current.description}
                </p>
              </div>

              {/* Raw logs viewer */}
              <div className="overflow-hidden rounded-lg border border-line bg-card">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-deep/75 px-3.5 py-2.5">
                  <div>
                    <h4 className="font-display text-sm font-bold text-ink">
                      {labels.logsTitle}
                    </h4>
                    <p className="text-xs text-ink-subtle">{labels.logsPinHint}</p>
                  </div>
                  {currentPins.length > 0 ? (
                    <Badge tone="accent">
                      <Pin size={12} aria-hidden="true" />
                      <span>
                        {currentPins.length} {labels.pinnedBadge}
                      </span>
                    </Badge>
                  ) : null}
                </div>

                <div className="bg-terminal p-2 font-mono text-xs leading-5">
                  <ol className="flex flex-col gap-1">
                    {current.logs.map((line, idx) => {
                      const lineNum = idx + 1;
                      const isPinned = pinnedSet.has(lineNum);
                      const isClue = clueSet.has(lineNum);

                      return (
                        <li key={lineNum}>
                          <button
                            type="button"
                            onClick={() => onTogglePin(lineNum)}
                            aria-pressed={isPinned}
                            className={`group flex min-h-11 sm:min-h-8 w-full cursor-pointer items-start gap-2 rounded-[4px] border px-2 py-1.5 text-left transition-colors ${focusRing} ${
                              isClue
                                ? "border-ok/65 bg-ok-soft text-ink"
                                : isPinned
                                  ? "border-accent/65 bg-accent-soft text-ink"
                                  : "border-transparent text-ink-muted hover:bg-card/65 hover:text-ink"
                            }`}
                          >
                            <span className="w-5 shrink-0 select-none text-right text-ink-subtle tabular-nums">
                              {lineNum}
                            </span>
                            <span className="mt-0.5 shrink-0">
                              <Pin
                                size={12}
                                aria-hidden="true"
                                className={
                                  isClue
                                    ? "text-ok"
                                    : isPinned
                                      ? "text-accent"
                                      : "text-ink-subtle opacity-45 group-hover:opacity-100"
                                }
                              />
                            </span>
                            <span className="min-w-0 flex-1 break-all whitespace-pre-wrap">
                              {line}
                            </span>
                            {isClue ? (
                              <span className="ml-1 shrink-0 rounded-[4px] border border-ok/50 bg-deep px-1.5 py-0.5 font-sans text-[11px] font-semibold text-ok">
                                {labels.evidenceTag}
                              </span>
                            ) : null}
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>

              {/* Context + Decision row */}
              <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                {/* Context tabs */}
                <div className="overflow-hidden rounded-lg border border-line bg-card">
                  <div className="border-b border-line bg-deep/65 px-3.5 py-2.5">
                    <h4 className="font-display text-sm font-bold text-ink">
                      {labels.contextTitle}
                    </h4>
                    <div
                      role="tablist"
                      aria-label={labels.contextTitle}
                      className="mt-2 flex flex-wrap gap-1.5"
                    >
                      {current.contextTabs.map((tab) => {
                        const selected = tab.id === effectiveTab?.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => onSelectContextTab(tab.id)}
                            className={`min-h-11 sm:min-h-8 cursor-pointer rounded-[4px] border px-2.5 py-1 text-xs font-semibold transition-colors ${focusRing} ${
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

                {/* Verdict & Feedback */}
                <div className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-card p-4">
                  <div className="flex flex-col gap-3">
                    <div>
                      <h4 className="font-display text-sm font-bold text-ink">
                        {labels.decisionTitle}
                      </h4>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {labels.decisionPrompt}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <button
                        type="button"
                        disabled={Boolean(currentResult)}
                        aria-pressed={currentResult?.chosenVerdict === "hujum"}
                        onClick={() => onChooseVerdict("hujum")}
                        className={`flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-[5px] border px-3.5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed ${focusRing} ${
                          currentResult?.chosenVerdict === "hujum"
                            ? "border-bad bg-bad-soft text-bad"
                            : "border-line-strong bg-deep text-ink hover:border-bad hover:bg-bad-soft/60 disabled:opacity-55"
                        }`}
                      >
                        <ShieldAlert size={16} aria-hidden="true" />
                        <span>{labels.realAttack}</span>
                      </button>

                      <button
                        type="button"
                        disabled={Boolean(currentResult)}
                        aria-pressed={currentResult?.chosenVerdict === "yolgon"}
                        onClick={() => onChooseVerdict("yolgon")}
                        className={`flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-[5px] border px-3.5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed ${focusRing} ${
                          currentResult?.chosenVerdict === "yolgon"
                            ? "border-ok bg-ok-soft text-ok"
                            : "border-line-strong bg-deep text-ink hover:border-ok hover:bg-ok-soft/60 disabled:opacity-55"
                        }`}
                      >
                        <ShieldCheck size={16} aria-hidden="true" />
                        <span>{labels.falseAlarm}</span>
                      </button>
                    </div>
                  </div>

                  {currentResult ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`animate-rise flex flex-col gap-2.5 rounded-[6px] border p-3.5 text-sm ${
                        currentResult.isCorrect
                          ? "border-ok/45 bg-ok-soft text-ink"
                          : "border-bad/45 bg-bad-soft text-ink"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-display font-bold">
                          {currentResult.isCorrect ? (
                            <CheckCircle2 size={16} aria-hidden="true" className="text-ok" />
                          ) : (
                            <XCircle size={16} aria-hidden="true" className="text-bad" />
                          )}
                          <span>
                            {currentResult.isCorrect
                              ? labels.feedbackCorrect
                              : labels.feedbackIncorrect}
                          </span>
                        </span>
                        <span className="font-mono text-xs text-ink-muted">
                          {labels.expectedPrefix}{" "}
                          <strong className="text-ink">
                            {labels.verdictLabel[current.verdict]}
                          </strong>
                        </span>
                      </div>

                      <p className="leading-6 text-ink-muted">{current.explanation}</p>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2 text-xs text-ink-subtle">
                        <span className="font-mono tabular-nums">
                          {interpolate(labels.pinnedEvidenceSummary, {
                            matched: currentResult.matchedClues.length,
                            total: current.clueLines.length,
                          })}
                        </span>
                      </div>

                      <p className="rounded-[4px] border border-line bg-deep/80 px-2.5 py-2 text-xs leading-5 text-ink-muted">
                        <strong className="text-ink">{labels.takeawayLabel}:</strong>{" "}
                        {current.takeaway}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {hasNextUnanswered ? (
                          <Button variant="primary" size="sm" onClick={onNextAlert}>
                            <span>{labels.nextAlert}</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </Button>
                        ) : (
                          <Button variant="primary" size="sm" onClick={onShowSummary}>
                            <span>{labels.viewSummary}</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
