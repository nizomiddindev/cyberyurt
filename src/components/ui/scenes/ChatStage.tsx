"use client";

import { Download, FileText, FileWarning, TriangleAlert, Users } from "lucide-react";
import { addMinutes, type ChatScene, type ChatSceneMessage } from "@/lib/lessons/scenes";
import { TypingDots, type StageProps } from "@/components/ui/scenes/shared";

// Sender name colours (illustration only, like a real messenger).
const SENDER_COLORS = ["text-sky-300", "text-amber-300", "text-pink-300", "text-violet-300", "text-teal-300"];

function colorFor(name: string): string {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return SENDER_COLORS[hash % SENDER_COLORS.length];
}

/** The file name with `mark` (last occurrence) highlighted as dangerous. */
function MarkedName({ name, mark, animate }: { name: string; mark?: string; animate: boolean }) {
  if (!mark) return <>{name}</>;
  const at = name.lastIndexOf(mark);
  if (at === -1) return <>{name}</>;
  return (
    <>
      {name.slice(0, at)}
      <mark
        className={`rounded-sm bg-bad/20 px-0.5 text-bad underline decoration-bad decoration-wavy underline-offset-4 ${
          animate ? "animate-pop" : ""
        }`}
      >
        {name.slice(at, at + mark.length)}
      </mark>
      {name.slice(at + mark.length)}
    </>
  );
}

function FileCard({
  file,
  mark,
  animate,
}: {
  file: NonNullable<ChatSceneMessage["file"]>;
  mark?: string;
  animate: boolean;
}) {
  const danger = Boolean(mark);
  return (
    <div
      className={`flex items-center gap-3 rounded-md border bg-deep px-3 py-2.5 transition-colors duration-500 ${
        danger ? "border-bad/70" : "border-line"
      }`}
    >
      <span
        key={danger ? "danger" : "doc"}
        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm ${
          danger ? "bg-bad/15 text-bad" : "bg-card-hover text-ink-muted"
        } ${danger && animate ? "animate-flip" : ""}`}
      >
        {danger ? <FileWarning size={20} aria-hidden="true" /> : <FileText size={20} aria-hidden="true" />}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="break-all font-mono text-[13px] leading-5 text-ink">
          <MarkedName name={file.name} mark={mark} animate={animate} />
        </span>
        {file.size ? (
          <span className="flex items-center gap-1 text-xs text-ink-subtle">
            <Download size={12} aria-hidden="true" />
            {file.size}
          </span>
        ) : null}
      </span>
      {danger ? (
        <TriangleAlert
          size={18}
          aria-hidden="true"
          className={`ml-auto shrink-0 text-bad ${animate ? "animate-pop" : ""}`}
        />
      ) : null}
    </div>
  );
}

function initials(title: string): string {
  return title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/**
 * Group chat: messages arrive one per beat, "X yozmoqda..." shows who is about
 * to write, and a message with `mark` highlights the danger inside the latest
 * attached file name.
 */
export function ChatStage({ scene, shown, animate, playing, labels }: StageProps & { scene: ChatScene }) {
  const visible = scene.messages.slice(0, shown);

  // Which file (message index) gets marked, and with what text.
  let markTarget = -1;
  let markText: string | undefined;
  visible.forEach((m, i) => {
    if (!m.mark) return;
    for (let j = i; j >= 0; j--) {
      if (visible[j].file) {
        markTarget = j;
        markText = m.mark;
        return;
      }
    }
  });

  const next = scene.messages[shown];

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-3 border-b border-line bg-card px-4 py-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent font-display text-xs font-bold text-on-accent">
          {initials(scene.title)}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold text-ink">{scene.title}</span>
          {scene.subtitle ? (
            <span className="flex items-center gap-1 text-xs text-ink-subtle">
              <Users size={12} aria-hidden="true" />
              {scene.subtitle}
            </span>
          ) : null}
        </span>
      </div>

      <div className="flex flex-col gap-3 bg-deep px-3 py-4 sm:px-5">
        {visible.map((m, i) => {
          const isNew = animate && i === shown - 1;
          const mine = Boolean(m.me);
          return (
            <div
              key={i}
              className={`flex max-w-[88%] flex-col gap-1.5 sm:max-w-[75%] ${
                mine ? "self-end items-end" : "self-start"
              } ${isNew ? "animate-rise" : ""}`}
            >
              <div
                className={`flex flex-col gap-2 rounded-lg px-3 py-2 ${
                  mine
                    ? "rounded-br-sm bg-accent text-on-accent"
                    : "rounded-bl-sm border border-line bg-card text-ink"
                }`}
              >
                {!mine ? (
                  <span className={`text-xs font-semibold ${colorFor(m.from)}`}>{m.from}</span>
                ) : null}
                {m.file ? (
                  <FileCard
                    file={m.file}
                    mark={i === markTarget ? markText : undefined}
                    animate={animate}
                  />
                ) : null}
                {m.text ? (
                  <p className={`text-sm leading-6 ${mine ? "font-medium" : ""}`}>{m.text}</p>
                ) : null}
              </div>
              {scene.time ? (
                <span className="px-1 font-mono text-[10px] text-ink-subtle">
                  {addMinutes(scene.time, i)}
                </span>
              ) : null}
            </div>
          );
        })}

        {playing && next ? (
          <div className={`flex ${next.me ? "justify-end" : "justify-start"} px-1`}>
            <TypingDots label={`${next.me ? labels.you : next.from} ${labels.typing}`} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
