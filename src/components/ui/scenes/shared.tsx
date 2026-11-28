"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

export interface SceneLabels {
  play: string;
  pause: string;
  replay: string;
  typing: string;
  you: string;
  looks: string;
  really: string;
  fakePart: string;
  realExt: string;
  statusCalm: string;
  statusAttack: string;
  statusBlocked: string;
  statusSafe: string;
}

/** Props every scene stage receives from the player. */
export interface StageProps {
  /** How many beats are visible (0..beats). */
  shown: number;
  /** False when rendering the final state without motion (reduced motion / size probe). */
  animate: boolean;
  /** True while the player is running (used for "typing..." indicators). */
  playing: boolean;
  labels: SceneLabels;
}

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia(REDUCED_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

/** True when the student asked the OS for less motion (false on the server). */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

/** Types `text` one character at a time; shows it all at once when not animating. */
export function TypedText({
  text,
  animate,
  speed = 55,
  onDone,
}: {
  text: string;
  animate: boolean;
  speed?: number;
  onDone?: () => void;
}) {
  const [count, setCount] = useState(animate ? 0 : text.length);

  useEffect(() => {
    if (!animate) return;
    let n = 0;
    const timer = window.setInterval(() => {
      n += 1;
      setCount(n);
      if (n >= text.length) {
        window.clearInterval(timer);
        onDone?.();
      }
    }, speed);
    return () => window.clearInterval(timer);
    // onDone is intentionally read once per typing run
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animate, text, speed]);

  const visible = animate ? text.slice(0, count) : text;
  return <>{visible}</>;
}

/** Counts from `from` to `to` (ease-out) while animating; shows `to` otherwise. */
export function CountUp({
  from,
  to,
  animate,
  durationMs = 1800,
}: {
  from: number;
  to: number;
  animate: boolean;
  durationMs?: number;
}) {
  const [value, setValue] = useState(animate ? from : to);

  useEffect(() => {
    if (!animate) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(from + (to - from) * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate, from, to, durationMs]);

  return <>{(animate ? value : to).toLocaleString("ru-RU")}</>;
}

/** Small "Name yozmoqda ..." indicator with three bouncing dots. */
export function TypingDots({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs text-ink-subtle">
      {label}
      <span aria-hidden="true" className="inline-flex gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="animate-dot h-1.5 w-1.5 rounded-full bg-ink-subtle"
            style={{ animationDelay: `${i * 160}ms` }}
          />
        ))}
      </span>
    </span>
  );
}
