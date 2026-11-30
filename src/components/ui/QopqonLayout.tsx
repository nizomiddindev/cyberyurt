import type { ReactNode } from "react";
import { Check, Lock, LockOpen, Mail, MessageSquare, Send, ShieldAlert, ShieldCheck, X } from "lucide-react";

export interface QopqonStagePart {
  text: string;
  /** Number of the clue shown on this piece after answering. */
  clueNumber?: number;
}

export interface QopqonStageView {
  kind: "sms" | "chat" | "email" | "site";
  from: QopqonStagePart;
  address?: QopqonStagePart;
  subject?: QopqonStagePart;
  body: QopqonStagePart[];
}

type Tone = "bad" | "ok";

function Piece({ part, tone }: { part: QopqonStagePart; tone: Tone | null }) {
  if (!part.clueNumber || !tone) return <>{part.text}</>;
  return (
    <mark
      className={`animate-flash rounded-sm px-0.5 text-ink underline decoration-2 underline-offset-4 ${
        tone === "bad"
          ? "bg-bad/15 decoration-bad decoration-wavy"
          : "bg-ok-soft decoration-ok"
      }`}
    >
      {part.text}
      <sup
        className={`ml-1 font-mono text-[10px] font-bold no-underline ${
          tone === "bad" ? "text-bad" : "text-ok"
        }`}
      >
        {part.clueNumber}
      </sup>
    </mark>
  );
}

function Body({ parts, tone }: { parts: QopqonStagePart[]; tone: Tone | null }) {
  return (
    <p className="whitespace-pre-line text-[15px] leading-7 text-ink">
      {parts.map((part, index) => (
        <Piece key={index} part={part} tone={tone} />
      ))}
    </p>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 text-sm">
      <span className="w-16 shrink-0 text-ink-subtle">{label}</span>
      <span className="min-w-0 break-words text-ink">{children}</span>
    </div>
  );
}

/** Draws the message the way it looks on a real device. */
export function QopqonStage({
  view,
  tone,
  labels,
}: {
  view: QopqonStageView;
  /** null = not answered yet, so nothing is marked. */
  tone: Tone | null;
  labels: { from: string; subject: string; sms: string; chat: string };
}) {
  if (view.kind === "email") {
    return (
      <div className="animate-rise overflow-hidden rounded-lg border border-line bg-deep">
        <div className="flex items-start gap-3 border-b border-line bg-card px-4 py-3">
          <Mail size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-ink-subtle" />
          <div className="flex min-w-0 flex-col gap-1">
            <Row label={labels.from}>
              <Piece part={view.from} tone={tone} />
              {view.address ? (
                <span className="block break-all font-mono text-xs leading-6 text-ink-muted">
                  <Piece part={view.address} tone={tone} />
                </span>
              ) : null}
            </Row>
            {view.subject ? (
              <Row label={labels.subject}>
                <span className="font-semibold">
                  <Piece part={view.subject} tone={tone} />
                </span>
              </Row>
            ) : null}
          </div>
        </div>
        <div className="px-4 py-5 sm:px-6">
          <Body parts={view.body} tone={tone} />
        </div>
      </div>
    );
  }

  if (view.kind === "site") {
    const secure = view.address?.text.startsWith("https://");
    return (
      <div className="animate-rise overflow-hidden rounded-lg border border-line bg-deep">
        <div className="flex items-center gap-2 border-b border-line bg-card px-3 py-2.5">
          <span aria-hidden="true" className="hidden gap-1.5 sm:flex">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          </span>
          <span className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-line bg-deep px-3 py-2">
            {secure ? (
              <Lock size={14} aria-hidden="true" className="shrink-0 text-ink-subtle" />
            ) : (
              <LockOpen size={14} aria-hidden="true" className="shrink-0 text-ink-subtle" />
            )}
            <span className="min-w-0 break-all font-mono text-xs leading-5 text-ink">
              {view.address ? <Piece part={view.address} tone={tone} /> : null}
            </span>
          </span>
        </div>
        <div className="flex flex-col gap-3 px-4 py-6 sm:px-8">
          <p className="font-display text-lg font-bold text-ink">
            <Piece part={view.from} tone={tone} />
          </p>
          <Body parts={view.body} tone={tone} />
        </div>
      </div>
    );
  }

  const isSms = view.kind === "sms";
  return (
    <div className="animate-rise overflow-hidden rounded-lg border border-line bg-deep">
      <div className="flex items-center gap-3 border-b border-line bg-card px-4 py-3">
        {isSms ? (
          <MessageSquare size={18} aria-hidden="true" className="shrink-0 text-ink-subtle" />
        ) : (
          <Send size={18} aria-hidden="true" className="shrink-0 text-ink-subtle" />
        )}
        <span className="flex min-w-0 flex-col">
          <span className="break-words text-sm font-semibold text-ink">
            <Piece part={view.from} tone={tone} />
          </span>
          <span className="text-xs text-ink-subtle">{isSms ? labels.sms : labels.chat}</span>
        </span>
      </div>
      <div className="px-4 py-5">
        <div className="max-w-lg rounded-lg rounded-bl-sm border border-line bg-card-hover px-4 py-3">
          <Body parts={view.body} tone={tone} />
        </div>
      </div>
    </div>
  );
}

/** Two big answers. */
export function QopqonAnswers({
  safeLabel,
  dangerLabel,
  onAnswer,
}: {
  safeLabel: string;
  dangerLabel: string;
  onAnswer: (answer: "xavfsiz" | "xavfli") => void;
}) {
  const base =
    "flex min-h-16 cursor-pointer items-center justify-center gap-3 rounded-lg border px-4 py-3 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98]";
  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => onAnswer("xavfsiz")}
        className={`${base} border-line-strong bg-card text-ink hover:border-ok hover:text-ok`}
      >
        <ShieldCheck size={20} aria-hidden="true" />
        {safeLabel}
      </button>
      <button
        type="button"
        onClick={() => onAnswer("xavfli")}
        className={`${base} border-line-strong bg-card text-ink hover:border-bad hover:text-bad`}
      >
        <ShieldAlert size={20} aria-hidden="true" />
        {dangerLabel}
      </button>
    </div>
  );
}

/** Numbered explanations that match the marks in the message. */
export function ClueList({
  items,
  tone,
}: {
  items: { number: number; text: string; clue: string }[];
  tone: Tone;
}) {
  return (
    <ol className="flex flex-col divide-y divide-line rounded-lg border border-line bg-card px-4">
      {items.map((item, index) => (
        <li
          key={item.number}
          style={{ animationDelay: `${index * 90}ms` }}
          className="animate-rise flex gap-3 py-3"
        >
          <span
            className={`font-mono text-sm font-bold ${tone === "bad" ? "text-bad" : "text-ok"}`}
          >
            {item.number}
          </span>
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="break-words text-sm font-medium text-ink">{item.text}</span>
            <span className="text-sm leading-6 text-ink-muted">{item.clue}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Dots for a round: current, right, wrong. */
export function RoundDots({
  total,
  results,
  label,
}: {
  total: number;
  results: boolean[];
  label: string;
}) {
  return (
    <div role="img" aria-label={label} className="flex items-center gap-1.5">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`h-2 rounded-full transition-all duration-300 ${
            i < results.length
              ? results[i]
                ? "w-5 bg-ok"
                : "w-5 bg-bad"
              : i === results.length
                ? "w-8 bg-ink"
                : "w-5 bg-line"
          }`}
        />
      ))}
    </div>
  );
}

/** Final score with every message and whether it was recognised. */
export function QopqonResult({
  score,
  total,
  verdict,
  rows,
}: {
  score: number;
  total: number;
  verdict: string;
  rows: { id: string; title: string; answer: string; correct: boolean }[];
}) {
  return (
    <section className="flex flex-col gap-5">
      <div className="animate-pop flex flex-col gap-2 rounded-lg border border-line bg-card p-6 shadow-card">
        <span className="font-display text-5xl font-bold leading-none text-ink tabular-nums sm:text-6xl">
          {score}
          <span className="text-2xl text-ink-subtle">/{total}</span>
        </span>
        <p className="max-w-[60ch] text-[15px] leading-7 text-ink-muted">{verdict}</p>
      </div>
      <ul className="overflow-hidden rounded-lg border border-line bg-card">
        {rows.map((row) => (
          <li
            key={row.id}
            className="flex min-h-12 items-center gap-3 border-b border-line px-4 py-2 text-sm last:border-b-0"
          >
            {row.correct ? (
              <Check size={18} strokeWidth={3} aria-hidden="true" className="shrink-0 text-ok" />
            ) : (
              <X size={18} strokeWidth={3} aria-hidden="true" className="shrink-0 text-bad" />
            )}
            <span className="min-w-0 flex-1 truncate text-ink">{row.title}</span>
            <span className="shrink-0 text-ink-muted">{row.answer}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
