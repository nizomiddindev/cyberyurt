"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { sceneBeatDuration, sceneBeats, type SceneSpec } from "@/lib/lessons/scenes";
import { ChatStage } from "@/components/ui/scenes/ChatStage";
import { FileStage } from "@/components/ui/scenes/FileStage";
import { MonitorStage } from "@/components/ui/scenes/MonitorStage";
import { PathStage } from "@/components/ui/scenes/PathStage";
import { TerminalStage } from "@/components/ui/scenes/TerminalStage";
import { useReducedMotion, type SceneLabels, type StageProps } from "@/components/ui/scenes/shared";

function renderStage(scene: SceneSpec, props: StageProps): ReactNode {
  switch (scene.kind) {
    case "chat":
      return <ChatStage scene={scene} {...props} />;
    case "file":
      return <FileStage scene={scene} {...props} />;
    case "path":
      return <PathStage scene={scene} {...props} />;
    case "terminal":
      return <TerminalStage scene={scene} {...props} />;
    case "monitor":
      return <MonitorStage scene={scene} {...props} />;
  }
}

/** Plain-text version of the whole scene for screen readers. */
function transcript(scene: SceneSpec): string {
  switch (scene.kind) {
    case "chat":
      return [scene.title, ...scene.messages.map((m) => `${m.from}: ${[m.file?.name, m.text].filter(Boolean).join(" — ")}`)].join(". ");
    case "file":
      return `${scene.name}. ${scene.looks} → ${scene.really}. ${scene.note ?? ""}`;
    case "path":
      return `${scene.path}. ${Object.values(scene.notes).join(". ")}`;
    case "terminal":
      return scene.lines.map((l) => `${l.cmd}${l.out ? ` → ${l.out}` : ""}${l.note ? ` (${l.note})` : ""}`).join(". ");
    case "monitor":
      return [scene.title, scene.time, `${scene.metric}: ${scene.to}`, scene.alert, scene.action, scene.result].join(". ");
  }
}

/**
 * Plays an animated lesson scene (`::scene` block): starts by itself when it
 * scrolls into view, one beat at a time, with play/pause and replay. Clicking
 * the stage skips to the next beat. With "reduce motion" the final state is
 * shown at once. The stage keeps the height of its final state so the page
 * below it never jumps.
 */
export function LessonScene({ scene, labels }: { scene: SceneSpec; labels: SceneLabels }) {
  const beats = sceneBeats(scene);
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [run, setRun] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  // Start once, the first time the scene is mostly visible.
  useEffect(() => {
    if (started || reduced) return;
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          setStep((s) => Math.max(1, s));
          setPlaying(true);
          observer.disconnect();
        }
      },
      // Start when the scene's top reaches the upper ~2/3 of the screen. A ratio
      // threshold would never fire for scenes taller than a phone screen.
      { threshold: 0, rootMargin: "0px 0px -35% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started, reduced]);

  // Advance one beat at a time while playing.
  useEffect(() => {
    if (!playing || reduced) return;
    const wait = sceneBeatDuration(scene, Math.max(0, step - 1));
    const timer = window.setTimeout(() => {
      if (step >= beats) setPlaying(false);
      else setStep((s) => Math.min(beats, s + 1));
    }, wait);
    return () => window.clearTimeout(timer);
  }, [playing, step, beats, reduced, scene]);

  const shown = reduced ? beats : step;
  const finished = shown >= beats && !playing;

  const replay = () => {
    setRun((r) => r + 1);
    setStarted(true);
    setStep(1);
    setPlaying(true);
  };

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (step >= beats) {
      replay();
      return;
    }
    setStarted(true);
    setStep((s) => Math.max(1, s));
    setPlaying(true);
  };

  const skipAhead = () => {
    if (reduced || step >= beats) return;
    setStarted(true);
    setStep((s) => Math.min(beats, Math.max(1, s + 1)));
  };

  return (
    <figure ref={rootRef} className="animate-rise flex flex-col gap-2">
      <p className="sr-only">{transcript(scene)}</p>

      <div
        aria-hidden="true"
        onClick={skipAhead}
        className={`theme-ink grid overflow-hidden rounded-lg border border-line-strong bg-deep ${
          !reduced && step < beats ? "cursor-pointer" : ""
        }`}
      >
        {/* Invisible final state reserves the height, so nothing below jumps. */}
        <div className="invisible col-start-1 row-start-1">
          {renderStage(scene, { shown: beats, animate: false, playing: false, labels })}
        </div>
        <div key={run} className="col-start-1 row-start-1">
          {renderStage(scene, { shown, animate: !reduced, playing, labels })}
        </div>
      </div>

      {!reduced ? (
        <figcaption className="flex items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? labels.pause : finished ? labels.replay : labels.play}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-transform hover:bg-accent-hover active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            {playing ? (
              <Pause size={18} aria-hidden="true" />
            ) : finished ? (
              <RotateCcw size={18} aria-hidden="true" />
            ) : (
              <Play size={18} aria-hidden="true" className="translate-x-px" />
            )}
          </button>

          <div className="flex flex-1 items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: beats }, (_, i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                  i < shown ? "bg-accent" : "bg-line"
                }`}
              />
            ))}
          </div>

          <span className="shrink-0 font-mono text-xs text-ink-subtle tabular-nums">
            {shown}/{beats}
          </span>

          {started && !finished ? (
            <button
              type="button"
              onClick={replay}
              aria-label={labels.replay}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
            >
              <RotateCcw size={16} aria-hidden="true" />
            </button>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
