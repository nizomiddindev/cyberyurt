"use client";

import { useEffect, useState } from "react";

const DAY_SECONDS = 24 * 60 * 60;
const TASHKENT_OFFSET_SECONDS = 5 * 60 * 60;

function secondsToMidnight(): number {
  const local = Math.floor(Date.now() / 1000) + TASHKENT_OFFSET_SECONDS;
  return DAY_SECONDS - (local % DAY_SECONDS);
}

function two(n: number): string {
  return String(n).padStart(2, "0");
}

/** Time until midnight in Tashkent, "05:12:09". Empty until the page is alive. */
export function MidnightCountdown({ label }: { label: string }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(secondsToMidnight());
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  const text =
    left === null
      ? "--:--:--"
      : `${two(Math.floor(left / 3600))}:${two(Math.floor((left % 3600) / 60))}:${two(left % 60)}`;

  return (
    <span className="font-mono text-xs tabular-nums">
      {label} <span className="font-semibold">{text}</span>
    </span>
  );
}
