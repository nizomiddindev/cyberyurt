"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Cpu,
  FileCode2,
  FileText,
  FolderOpen,
  GripVertical,
  Lightbulb,
  Lock,
  Mail,
  MessageSquare,
  Network,
  Pin,
  RotateCcw,
  Search,
  ShieldCheck,
  Usb,
  X,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button, LinkButton } from "@/components/ui/Button";
import type {
  CaseQuestion,
  EvidenceFile,
  EvidenceFileKind,
  PinnedEvidence,
  TergovCase,
  TimelineCard,
} from "@/lib/tergov/types";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export interface CaseRoomLabels {
  backToHub: string;
  matchesCount: string;
  case: {
    briefingTitle: string;
    filesTitle: string;
    viewerTitle: string;
    searchPlaceholder: string;
    pinHint: string;
    pinnedTitle: string;
    pinnedEmpty: string;
    unpin: string;
    questionsTitle: string;
    questionProgress: string;
    answerPlaceholder: string;
    checkButton: string;
    hintButton: string;
    hintStep1: string;
    hintStep2: string;
    correctTag: string;
    lockedTag: string;
    goToTimeline: string;
    timelineTitle: string;
    timelineIntro: string;
    moveUp: string;
    moveDown: string;
    checkTimeline: string;
    timelineWrong: string;
    timelineScore: string;
    timelineSuccess: string;
    reportTitle: string;
    reportAttackTitle: string;
    reportDefenseTitle: string;
    reportLessonsTitle: string;
    retryCase: string;
    tabFiles: string;
    tabViewer: string;
    tabQuestions: string;
    stepQuestions: string;
    stepTimeline: string;
    stepReport: string;
  };
}

function FileKindIcon({ kind }: { kind: EvidenceFileKind }) {
  switch (kind) {
    case "mail":
      return <Mail size={15} aria-hidden="true" className="shrink-0 text-warn" />;
    case "process":
      return <Cpu size={15} aria-hidden="true" className="shrink-0 text-bad" />;
    case "network":
      return <Network size={15} aria-hidden="true" className="shrink-0 text-info" />;
    case "chat":
      return <MessageSquare size={15} aria-hidden="true" className="shrink-0 text-accent" />;
    case "files":
      return <FolderOpen size={15} aria-hidden="true" className="shrink-0 text-warn" />;
    case "usb":
      return <Usb size={15} aria-hidden="true" className="shrink-0 text-bad" />;
    case "config":
      return <FileCode2 size={15} aria-hidden="true" className="shrink-0 text-info" />;
    case "log":
    default:
      return <FileText size={15} aria-hidden="true" className="shrink-0 text-ink-muted" />;
  }
}

/** Top strip for the investigation case room with 3-phase progress indicator. */
export function CaseTopBar({
  item,
  phase,
  solvedQuestions,
  totalQuestions,
  onSelectPhase,
  canOpenTimeline,
  canOpenReport,
  labels,
}: {
  item: TergovCase;
  phase: "questions" | "timeline" | "report";
  solvedQuestions: number;
  totalQuestions: number;
  onSelectPhase: (p: "questions" | "timeline" | "report") => void;
  canOpenTimeline: boolean;
  canOpenReport: boolean;
  labels: CaseRoomLabels;
}) {
  const steps: {
    id: "questions" | "timeline" | "report";
    label: string;
    enabled: boolean;
  }[] = [
    {
      id: "questions",
      label: `${labels.case.stepQuestions} (${solvedQuestions}/${totalQuestions})`,
      enabled: true,
    },
    { id: "timeline", label: labels.case.stepTimeline, enabled: canOpenTimeline },
    { id: "report", label: labels.case.stepReport, enabled: canOpenReport },
  ];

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
              {item.title}
            </h1>
            <p className="truncate font-mono text-[11px] text-ink-subtle">
              {item.organisation}
            </p>
          </div>
        </div>

        <nav aria-label={labels.case.questionsTitle} className="flex flex-wrap items-center gap-1.5">
          {steps.map((step) => {
            const active = phase === step.id;
            return (
              <button
                key={step.id}
                type="button"
                disabled={!step.enabled}
                onClick={() => onSelectPhase(step.id)}
                className={`min-h-9 sm:min-h-8 cursor-pointer rounded-[4px] border px-2.5 py-1 font-mono text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${focusRing} ${
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-line bg-deep text-ink-muted hover:text-ink"
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

/** Left pane: briefing + "Dalillar" evidence files list. */
export function CaseFilesPane({
  briefing,
  files,
  activeFileId,
  pinnedCountByFile,
  onSelectFile,
  labels,
}: {
  briefing: string;
  files: EvidenceFile[];
  activeFileId: string;
  pinnedCountByFile: Record<string, number>;
  onSelectFile: (id: string) => void;
  labels: CaseRoomLabels;
}) {
  return (
    <aside
      aria-label={labels.case.filesTitle}
      className="flex min-h-0 flex-col border-line bg-deep/55 lg:border-r"
    >
      <div className="shrink-0 border-b border-line bg-card/65 p-3.5">
        <h2 className="font-display text-xs font-bold uppercase tracking-wider text-accent">
          {labels.case.briefingTitle}
        </h2>
        <p className="mt-1.5 text-xs leading-5 text-ink-muted">{briefing}</p>
      </div>

      <div className="shrink-0 border-b border-line px-3.5 py-2">
        <h2 className="font-display text-sm font-bold text-ink">
          {labels.case.filesTitle}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        <ul className="flex flex-col gap-1.5">
          {files.map((file) => {
            const selected = file.id === activeFileId;
            const pins = pinnedCountByFile[file.id] ?? 0;

            return (
              <li key={file.id}>
                <button
                  type="button"
                  onClick={() => onSelectFile(file.id)}
                  aria-current={selected ? "true" : undefined}
                  className={`flex w-full cursor-pointer items-start gap-2.5 rounded-[6px] border px-3 py-2.5 text-left transition-colors ${focusRing} ${
                    selected
                      ? "border-accent bg-card-hover text-ink"
                      : "border-line bg-card/70 text-ink-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  <span className="mt-0.5">
                    <FileKindIcon kind={file.kind} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-mono text-xs font-semibold text-ink">
                      {file.name}
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] text-ink-subtle tabular-nums">
                      {file.lines.length} qator
                      {pins > 0 ? ` · ${pins} dalil` : ""}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

/** Center pane: monospace evidence viewer with line numbers, search + match count, and click-to-pin. */
export function CaseEvidenceViewerPane({
  file,
  searchQuery,
  matchingLineNumbers,
  totalMatches,
  pinnedLineNumbers,
  onSearchChange,
  onTogglePin,
  labels,
}: {
  file: EvidenceFile;
  searchQuery: string;
  matchingLineNumbers: number[];
  totalMatches: number;
  pinnedLineNumbers: number[];
  onSearchChange: (val: string) => void;
  onTogglePin: (lineNumber: number) => void;
  labels: CaseRoomLabels;
}) {
  const pinnedSet = new Set(pinnedLineNumbers);
  const matchingSet = new Set(matchingLineNumbers);

  return (
    <section
      aria-label={`${labels.case.viewerTitle}: ${file.name}`}
      className="flex min-h-0 min-w-0 flex-1 flex-col bg-page"
    >
      <div className="shrink-0 border-b border-line bg-card px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <FileKindIcon kind={file.kind} />
            <h2 className="truncate font-mono text-sm font-bold text-ink">
              {file.name}
            </h2>
          </div>
          <span className="text-xs text-ink-subtle">{labels.case.pinHint}</span>
        </div>
        <p className="mt-1 text-xs leading-5 text-ink-muted">{file.summary}</p>

        <div className="mt-2.5 flex flex-wrap items-center gap-2">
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
              placeholder={labels.case.searchPlaceholder}
              aria-label={labels.case.searchPlaceholder}
              className={`min-h-10 sm:min-h-8 w-full rounded-[5px] border border-line-strong bg-terminal pl-8 pr-3 font-mono text-xs text-ink placeholder:text-ink-subtle ${focusRing}`}
            />
          </div>
          {searchQuery.trim() ? (
            <span className="font-mono text-xs font-semibold text-accent tabular-nums">
              {totalMatches} {labels.matchesCount}
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-terminal p-2 font-mono text-xs leading-5">
        <table className="w-full border-collapse">
          <tbody>
            {file.lines.map((line, idx) => {
              const lineNum = idx + 1;
              if (searchQuery.trim() && !matchingSet.has(lineNum)) {
                return null;
              }
              const isPinned = pinnedSet.has(lineNum);

              return (
                <tr
                  key={lineNum}
                  onClick={() => onTogglePin(lineNum)}
                  className={`cursor-pointer border-b border-line/30 transition-colors ${
                    isPinned
                      ? "bg-accent-soft text-ink"
                      : "text-ink-muted hover:bg-card/55 hover:text-ink"
                  }`}
                >
                  <td className="w-10 select-none px-2 py-1.5 text-right align-top text-ink-subtle tabular-nums">
                    {lineNum}
                  </td>
                  <td className="w-7 px-1 py-1.5 align-top">
                    <button
                      type="button"
                      aria-label={`#${lineNum} ${labels.case.pinnedTitle}`}
                      aria-pressed={isPinned}
                      onClick={(e) => {
                        e.stopPropagation();
                        onTogglePin(lineNum);
                      }}
                      className={`inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded ${focusRing}`}
                    >
                      <Pin
                        size={12}
                        aria-hidden="true"
                        className={isPinned ? "text-accent" : "text-ink-subtle opacity-45"}
                      />
                    </button>
                  </td>
                  <td className="break-all px-2 py-1.5 align-top whitespace-pre-wrap">
                    {line}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** Right pane: pinned evidence tray + ordered unlocking questions with targeted nudges & 2-step hints. */
export function CaseQuestionsPane({
  questions,
  solvedAnswers,
  activeIndex,
  draftInput,
  nudgeMessage,
  revealedHints,
  pinnedEvidence,
  onChangeDraft,
  onSubmitAnswer,
  onRevealHint,
  onUnpin,
  onGoToTimeline,
  labels,
}: {
  questions: CaseQuestion[];
  solvedAnswers: Record<string, string>;
  activeIndex: number;
  draftInput: string;
  nudgeMessage: string | null;
  revealedHints: Record<string, number>;
  pinnedEvidence: PinnedEvidence[];
  onChangeDraft: (val: string) => void;
  onSubmitAnswer: (raw: string) => void;
  onRevealHint: (questionId: string) => void;
  onUnpin: (fileId: string, lineNumber: number) => void;
  onGoToTimeline: () => void;
  labels: CaseRoomLabels;
}) {
  const allSolved = Object.keys(solvedAnswers).length >= questions.length;

  return (
    <aside
      aria-label={labels.case.questionsTitle}
      className="flex min-h-0 flex-col border-line bg-card/55 lg:border-l"
    >
      <div className="shrink-0 border-b border-line bg-card px-4 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-sm font-bold text-ink">
            {labels.case.questionsTitle}
          </h2>
          <span className="font-mono text-xs text-accent tabular-nums">
            {Object.keys(solvedAnswers).length}/{questions.length}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto p-3.5">
        {/* Pinned evidence tray */}
        <details className="rounded-[6px] border border-line bg-deep/75 p-2.5">
          <summary className="flex cursor-pointer items-center justify-between gap-2 text-xs font-semibold text-ink">
            <span className="inline-flex items-center gap-1.5">
              <Pin size={13} aria-hidden="true" className="text-accent" />
              <span>{labels.case.pinnedTitle}</span>
            </span>
            <span className="font-mono text-ink-subtle tabular-nums">
              {pinnedEvidence.length}
            </span>
          </summary>
          {pinnedEvidence.length === 0 ? (
            <p className="mt-2 text-xs text-ink-subtle">{labels.case.pinnedEmpty}</p>
          ) : (
            <ul className="mt-2 flex flex-col gap-1.5">
              {pinnedEvidence.map((item) => (
                <li
                  key={`${item.fileId}:${item.lineNumber}`}
                  className="flex items-start gap-2 rounded-[4px] border border-accent/30 bg-terminal px-2 py-1.5 font-mono text-[11px]"
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-accent">
                      {item.fileName}:{item.lineNumber}
                    </span>
                    <div className="break-all text-ink-muted">{item.text}</div>
                  </div>
                  <button
                    type="button"
                    aria-label={labels.case.unpin}
                    onClick={() => onUnpin(item.fileId, item.lineNumber)}
                    className={`inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded text-ink-subtle hover:text-bad ${focusRing}`}
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </details>

        {/* Questions list */}
        <ol className="flex flex-col gap-3">
          {questions.map((q, idx) => {
            const solvedVal = solvedAnswers[q.id];
            const isSolved = Boolean(solvedVal);
            const isActive = !allSolved && idx === activeIndex;
            const isLocked = !isSolved && !isActive;
            const hintLevel = revealedHints[q.id] ?? 0;

            return (
              <li
                key={q.id}
                className={`rounded-lg border p-3.5 transition-colors ${
                  isSolved
                    ? "border-ok/40 bg-ok-soft/60"
                    : isActive
                      ? "border-accent/60 bg-card shadow-card"
                      : "border-line bg-deep/50 opacity-60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-ink-subtle tabular-nums">
                    {labels.case.questionProgress} {idx + 1}/{questions.length}
                  </span>
                  {isSolved ? (
                    <Badge tone="success">
                      <CheckCircle2 size={12} aria-hidden="true" />
                      <span>{labels.case.correctTag}</span>
                    </Badge>
                  ) : isLocked ? (
                    <span className="inline-flex items-center gap-1 text-[11px] text-ink-subtle">
                      <Lock size={12} aria-hidden="true" />
                      <span>{labels.case.lockedTag}</span>
                    </span>
                  ) : null}
                </div>

                <p className="mt-2 text-sm font-semibold leading-6 text-ink">
                  {q.prompt}
                </p>

                {isSolved ? (
                  <div className="mt-2.5 flex flex-col gap-1.5 border-t border-ok/25 pt-2">
                    <div className="font-mono text-xs font-semibold text-ok">
                      {solvedVal}
                    </div>
                    <p className="text-xs leading-5 text-ink-muted">{q.explain}</p>
                  </div>
                ) : isActive ? (
                  <div className="mt-3 flex flex-col gap-2.5">
                    {q.kind === "text" ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          onSubmitAnswer(draftInput);
                        }}
                        className="flex flex-col gap-2"
                      >
                        <input
                          type="text"
                          value={draftInput}
                          onChange={(e) => onChangeDraft(e.target.value)}
                          placeholder={q.placeholder ?? labels.case.answerPlaceholder}
                          aria-label={q.prompt}
                          className={`min-h-11 sm:min-h-9 w-full rounded-[5px] border border-line-strong bg-deep px-3 py-1.5 font-mono text-sm text-ink placeholder:text-ink-subtle ${focusRing}`}
                        />
                        <div className="flex flex-wrap items-center gap-2">
                          <Button type="submit" variant="primary" size="sm">
                            {labels.case.checkButton}
                          </Button>
                          {hintLevel < 2 ? (
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => onRevealHint(q.id)}
                            >
                              <Lightbulb size={14} aria-hidden="true" />
                              <span>
                                {hintLevel === 0
                                  ? labels.case.hintStep1
                                  : labels.case.hintStep2}
                              </span>
                            </Button>
                          ) : null}
                        </div>
                      </form>
                    ) : (
                      <div className="flex flex-col gap-2">
                        {q.options?.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => onSubmitAnswer(opt)}
                            className={`min-h-11 sm:min-h-9 w-full cursor-pointer rounded-[5px] border border-line-strong bg-deep px-3 py-2 text-left text-xs font-semibold leading-5 text-ink transition-colors hover:border-accent hover:bg-card-hover ${focusRing}`}
                          >
                            {opt}
                          </button>
                        ))}
                        {hintLevel < 2 ? (
                          <div className="pt-1">
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => onRevealHint(q.id)}
                            >
                              <Lightbulb size={14} aria-hidden="true" />
                              <span>
                                {hintLevel === 0
                                  ? labels.case.hintStep1
                                  : labels.case.hintStep2}
                              </span>
                            </Button>
                          </div>
                        ) : null}
                      </div>
                    )}

                    {/* Hints */}
                    {hintLevel >= 1 ? (
                      <div className="rounded-[5px] border border-warn/40 bg-warn-soft px-3 py-2 text-xs leading-5 text-ink">
                        <span className="font-semibold text-warn">
                          {labels.case.hintStep1}:{" "}
                        </span>
                        {q.hints[0]}
                      </div>
                    ) : null}
                    {hintLevel >= 2 ? (
                      <div className="rounded-[5px] border border-info/50 bg-info-soft px-3 py-2 text-xs leading-5 text-ink">
                        <span className="font-semibold text-ink">
                          {labels.case.hintStep2}:{" "}
                        </span>
                        {q.hints[1]}
                      </div>
                    ) : null}

                    {/* Targeted nudge on wrong answer */}
                    <div aria-live="polite">
                      {nudgeMessage ? (
                        <div className="animate-shake flex items-start gap-2 rounded-[5px] border border-bad/45 bg-bad-soft px-3 py-2 text-xs leading-5 text-ink">
                          <XCircle
                            size={15}
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-bad"
                          />
                          <span>{nudgeMessage}</span>
                        </div>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>

        {allSolved ? (
          <div className="pt-1">
            <Button variant="primary" size="lg" fullWidth onClick={onGoToTimeline}>
              <span>{labels.case.goToTimeline}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        ) : null}
      </div>
    </aside>
  );
}

/** Phase 2: "Voqealar zanjiri" ordering board (keyboard up/down buttons + optional drag-and-drop). */
export function CaseTimelineBoard({
  cards,
  checkResult,
  onMove,
  onReorder,
  onCheck,
  onOpenReport,
  labels,
}: {
  cards: TimelineCard[];
  checkResult: {
    isCorrect: boolean;
    correctPositions: number;
    total: number;
    perCardCorrect: Record<string, boolean>;
  } | null;
  onMove: (index: number, delta: -1 | 1) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onCheck: () => void;
  onOpenReport: () => void;
  labels: CaseRoomLabels;
}) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        <div className="rounded-lg border border-line-strong bg-card p-5 shadow-card">
          <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
            {labels.case.timelineTitle}
          </h2>
          <p className="mt-1.5 text-sm leading-6 text-ink-muted">
            {labels.case.timelineIntro}
          </p>
        </div>

        <ol className="flex flex-col gap-3">
          {cards.map((card, idx) => {
            const slotStatus = checkResult ? checkResult.perCardCorrect[card.id] : undefined;
            const borderClass =
              slotStatus === true
                ? "border-ok/60 bg-ok-soft/45"
                : slotStatus === false
                  ? "border-bad/60 bg-bad-soft/45"
                  : "border-line bg-card";

            return (
              <li
                key={card.id}
                draggable={!checkResult?.isCorrect}
                onDragStart={() => setDragIndex(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIndex !== null) {
                    onReorder(dragIndex, idx);
                    setDragIndex(null);
                  }
                }}
                onDragEnd={() => setDragIndex(null)}
                className={`flex items-center gap-3 rounded-lg border p-3.5 shadow-card transition-colors ${borderClass}`}
              >
                <span
                  aria-hidden="true"
                  className="hidden cursor-grab text-ink-subtle sm:inline-flex"
                >
                  <GripVertical size={18} />
                </span>

                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] border border-line-strong bg-deep font-mono text-sm font-bold text-accent tabular-nums">
                  {idx + 1}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-base font-bold text-ink">
                      {card.title}
                    </span>
                    {checkResult?.isCorrect ? (
                      <Badge tone="accent">{card.time}</Badge>
                    ) : null}
                  </div>
                  <p className="mt-0.5 text-sm text-ink-muted">{card.detail}</p>
                </div>

                {!checkResult?.isCorrect ? (
                  <div className="flex shrink-0 flex-col gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      aria-label={`${card.title} — ${labels.case.moveUp}`}
                      onClick={() => onMove(idx, -1)}
                      className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[5px] border border-line-strong bg-deep text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35 ${focusRing}`}
                    >
                      <ArrowUp size={15} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === cards.length - 1}
                      aria-label={`${card.title} — ${labels.case.moveDown}`}
                      onClick={() => onMove(idx, 1)}
                      className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[5px] border border-line-strong bg-deep text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35 ${focusRing}`}
                    >
                      <ArrowDown size={15} aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <CheckCircle2 size={20} aria-hidden="true" className="shrink-0 text-ok" />
                )}
              </li>
            );
          })}
        </ol>

        <div aria-live="polite" className="flex flex-col gap-3">
          {checkResult && !checkResult.isCorrect ? (
            <div className="animate-shake rounded-lg border border-bad/50 bg-bad-soft px-4 py-3 text-sm text-ink">
              <div className="font-semibold text-bad">
                {labels.case.timelineScore}: {checkResult.correctPositions}/{checkResult.total}
              </div>
              <p className="mt-0.5 text-ink-muted">{labels.case.timelineWrong}</p>
            </div>
          ) : null}

          {checkResult?.isCorrect ? (
            <div className="animate-pop flex flex-wrap items-center justify-between gap-3 rounded-lg border border-ok/50 bg-ok-soft px-4 py-3.5">
              <div className="flex items-center gap-2 font-semibold text-ink">
                <CheckCircle2 size={18} aria-hidden="true" className="text-ok" />
                <span>{labels.case.timelineSuccess}</span>
              </div>
              <Button variant="primary" onClick={onOpenReport}>
                <span>{labels.case.reportTitle}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            </div>
          ) : (
            <div className="flex justify-end">
              <Button variant="primary" size="lg" onClick={onCheck}>
                {labels.case.checkTimeline}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Phase 3: Final Investigation Report explaining the full attack & defenses. */
export function CaseFinalReportView({
  item,
  lessonTitles,
  nextCase,
  onRetry,
  labels,
}: {
  item: TergovCase;
  lessonTitles: Record<string, string>;
  nextCase?: { slug: string; title: string } | null;
  onRetry: () => void;
  labels: CaseRoomLabels;
}) {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
      <div className="mx-auto flex max-w-4xl flex-col gap-6 pb-8">
        <section className="animate-rise rounded-lg border border-ok/45 bg-card p-6 shadow-card">
          <Badge tone="success">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>{labels.case.reportTitle}</span>
          </Badge>
          <h2 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
            {item.title}
          </h2>
          <p className="mt-1 font-mono text-xs text-ink-subtle">
            {item.organisation}
          </p>

          <div className="mt-5 border-t border-line pt-4">
            <h3 className="font-display text-base font-bold text-accent">
              {labels.case.reportAttackTitle}
            </h3>
            <p className="mt-2 text-base leading-7 text-ink-muted">
              {item.report.summary}
            </p>
          </div>
        </section>

        {/* Confirmed timeline */}
        <section className="rounded-lg border border-line bg-card p-5 shadow-card sm:p-6">
          <h3 className="font-display text-lg font-bold text-ink">
            {labels.case.timelineTitle}
          </h3>
          <ol className="mt-4 flex flex-col gap-2.5">
            {item.timeline.map((step) => (
              <li
                key={step.id}
                className="flex flex-col gap-1 rounded-[6px] border border-line bg-deep/75 p-3.5 sm:flex-row sm:items-start sm:gap-4"
              >
                <span className="shrink-0 font-mono text-xs font-bold text-accent tabular-nums sm:w-28">
                  {step.time}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-ink">{step.title}</div>
                  <p className="mt-0.5 text-sm text-ink-muted">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* How to defend */}
        <section className="rounded-lg border border-line bg-card p-5 shadow-card sm:p-6">
          <h3 className="font-display text-lg font-bold text-ink">
            {labels.case.reportDefenseTitle}
          </h3>
          <ul className="mt-3 flex flex-col gap-2.5">
            {item.report.defenses.map((def) => (
              <li
                key={def}
                className="flex items-start gap-2.5 text-sm leading-6 text-ink-muted"
              >
                <ShieldCheck
                  size={17}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-ok"
                />
                <span>{def}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Related CyberYurt lessons */}
        <section className="rounded-lg border border-line bg-card p-5 shadow-card sm:p-6">
          <h3 className="font-display text-lg font-bold text-ink">
            {labels.case.reportLessonsTitle}
          </h3>
          <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {item.report.lessonIds.map((lid) => (
              <li key={lid}>
                <Link
                  href={`/darslar/${lid}`}
                  className={`flex min-h-12 items-center justify-between gap-3 rounded-[6px] border border-line-strong bg-deep px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent ${focusRing}`}
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen size={16} aria-hidden="true" className="text-accent" />
                    <span>{lessonTitles[lid] ?? lid}</span>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button variant="secondary" onClick={onRetry}>
            <RotateCcw size={15} aria-hidden="true" />
            <span>{labels.case.retryCase}</span>
          </Button>
          <div className="flex flex-wrap items-center gap-3">
            <LinkButton href="/tergov" variant="secondary">
              {labels.backToHub}
            </LinkButton>
            {nextCase ? (
              <LinkButton href={`/tergov/ish/${nextCase.slug}`} variant="primary">
                <span>{nextCase.title}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </LinkButton>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Phone tabs for investigation case room (<1024px). */
export function CaseMobileTabs({
  activeTab,
  filesCount,
  solvedCount,
  totalQuestions,
  onSelectTab,
  labels,
}: {
  activeTab: "files" | "viewer" | "questions";
  filesCount: number;
  solvedCount: number;
  totalQuestions: number;
  onSelectTab: (tab: "files" | "viewer" | "questions") => void;
  labels: CaseRoomLabels;
}) {
  return (
    <div
      role="tablist"
      aria-label={labels.case.filesTitle}
      className="grid shrink-0 grid-cols-3 border-b border-line bg-card lg:hidden"
    >
      {(
        [
          ["files", `${labels.case.tabFiles} (${filesCount})`],
          ["viewer", labels.case.tabViewer],
          ["questions", `${labels.case.tabQuestions} (${solvedCount}/${totalQuestions})`],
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
  );
}
