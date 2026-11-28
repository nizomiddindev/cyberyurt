"use client";

import { useState } from "react";
import { CornerDownLeft } from "lucide-react";
import type { TerminalScene, TerminalSceneLine } from "@/lib/lessons/scenes";
import { TypedText, type StageProps } from "@/components/ui/scenes/shared";

function Prompt({ text }: { text: string }) {
  return <span className="text-accent">{text}</span>;
}

/** One command: typed (when it is the active beat), then its output fades in. */
function CommandLine({
  line,
  prompt,
  active,
}: {
  line: TerminalSceneLine;
  prompt: string;
  active: boolean;
}) {
  const [typed, setTyped] = useState(!active);
  return (
    <div className="flex flex-col">
      <div className="whitespace-pre-wrap break-all">
        <Prompt text={line.prompt ?? prompt} />{" "}
        <span className="text-ink">
          <TypedText text={line.cmd} animate={active} speed={60} onDone={() => setTyped(true)} />
        </span>
        {active && !typed ? (
          <span aria-hidden="true" className="animate-blink ml-px inline-block h-4 w-2 translate-y-0.5 bg-accent" />
        ) : null}
      </div>
      {typed && line.out ? (
        <div className={`whitespace-pre-wrap break-all text-ink-muted ${active ? "animate-rise" : ""}`}>
          {line.out}
        </div>
      ) : null}
    </div>
  );
}

/** A terminal that replays commands one per beat, with a short note for each step. */
export function TerminalStage({ scene, shown, animate }: StageProps & { scene: TerminalScene }) {
  const current = Math.max(0, shown - 1);
  const currentLine = shown > 0 ? scene.lines[current] : undefined;
  const finished = shown >= scene.lines.length;
  const title = scene.title ?? scene.prompt.replace(/[:$#].*$/, "");

  return (
    <div className="flex flex-col bg-deep">
      <div className="flex items-center gap-2 border-b border-line bg-card px-3 py-2">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="ml-2 truncate font-mono text-xs text-ink-subtle">{title}</span>
      </div>

      <div className="flex min-h-40 flex-col gap-2 px-4 py-4 font-mono text-[13px] leading-6 sm:text-sm">
        {scene.lines.slice(0, shown).map((line, i) => (
          <CommandLine
            key={i}
            line={line}
            prompt={scene.prompt}
            active={animate && i === shown - 1}
          />
        ))}
        {finished || shown === 0 ? (
          <div>
            <Prompt text={finished ? scene.prompt : (scene.lines[0]?.prompt ?? scene.prompt)} />{" "}
            <span aria-hidden="true" className="animate-blink inline-block h-4 w-2 translate-y-0.5 bg-accent" />
          </div>
        ) : null}
      </div>

      <div className="flex min-h-12 items-start gap-2 border-t border-line bg-card px-4 py-3 text-sm leading-6 text-ink-muted">
        {currentLine?.note ? (
          <p key={current} className={`flex items-start gap-2 ${animate ? "animate-rise" : ""}`}>
            <CornerDownLeft size={16} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
            <span>
              <span className="font-mono text-ink">{currentLine.cmd}</span>
              <span className="text-ink-subtle"> — </span>
              {currentLine.note}
            </span>
          </p>
        ) : null}
      </div>
    </div>
  );
}
