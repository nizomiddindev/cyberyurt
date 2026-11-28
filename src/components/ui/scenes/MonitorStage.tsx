"use client";

import { Activity, Ban, Moon, ShieldCheck, Siren } from "lucide-react";
import type { MonitorScene } from "@/lib/lessons/scenes";
import { CountUp, type StageProps } from "@/components/ui/scenes/shared";

// Chart lines in a 600x120 box: quiet night, the spike, then the drop after blocking.
const CALM = "M0,100 L45,98 L90,101 L135,97 L180,100 L225,98 L270,99";
const SPIKE = "M270,99 L295,72 L320,40 L345,20 L370,12 L395,10 L420,14";
const DROP = "M420,14 L445,58 L470,92 L500,100 L540,99 L570,101 L600,99";

/**
 * Security monitor in 5 beats:
 * 1. quiet night, 2. attempts spike and the counter races up,
 * 3. red alert, 4. the analyst blocks the attacker, 5. safe again.
 */
export function MonitorStage({ scene, shown, animate, labels }: StageProps & { scene: MonitorScene }) {
  const status =
    shown >= 5
      ? { text: labels.statusSafe, cls: "border-accent/60 bg-accent-soft text-accent" }
      : shown >= 4
        ? { text: labels.statusBlocked, cls: "border-amber-400/60 bg-amber-400/10 text-amber-300" }
        : shown >= 2
          ? { text: labels.statusAttack, cls: "border-bad/70 bg-bad/15 text-bad" }
          : { text: labels.statusCalm, cls: "border-accent/60 bg-accent-soft text-accent" };

  return (
    <div className="flex flex-col bg-deep">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-card px-4 py-3">
        <span className="flex min-w-0 items-center gap-2">
          <Activity size={16} aria-hidden="true" className="shrink-0 text-accent" />
          <span className="min-w-0 truncate text-sm font-semibold text-ink">{scene.title}</span>
        </span>
        <span className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-1 font-mono text-xs text-ink-subtle min-[400px]:flex">
            <Moon size={13} aria-hidden="true" />
            {scene.time}
          </span>
          <span
            key={status.text}
            className={`rounded-sm border px-2 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider ${status.cls} ${
              animate ? "animate-pop" : ""
            }`}
          >
            {status.text}
          </span>
        </span>
      </div>

      <div className="flex flex-col gap-4 px-4 py-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <span className="text-xs text-ink-subtle">{scene.metric}</span>
          <span
            className={`font-mono text-4xl font-semibold leading-none tabular-nums sm:text-5xl ${
              shown >= 2 ? "text-bad" : "text-ink"
            }`}
          >
            {shown < 2 ? (
              scene.from.toLocaleString("ru-RU")
            ) : (
              <CountUp from={scene.from} to={scene.to} animate={animate && shown === 2} durationMs={2000} />
            )}
          </span>
        </div>

        <svg
          viewBox="0 0 600 120"
          className="h-28 w-full overflow-visible sm:h-32"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[30, 60, 90].map((y) => (
            <line key={y} x1="0" x2="600" y1={y} y2={y} className="stroke-line" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          <path d={CALM} fill="none" className="stroke-accent" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          {shown >= 2 ? (
            <path
              d={SPIKE}
              fill="none"
              className={`stroke-bad ${animate && shown === 2 ? "animate-draw" : ""}`}
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
            />
          ) : null}
          {shown >= 4 ? (
            <path
              d={DROP}
              fill="none"
              className={`stroke-accent ${animate && shown === 4 ? "animate-draw" : ""}`}
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
            />
          ) : null}
        </svg>

        <div className="flex flex-col gap-2">
          {shown >= 3 ? (
            <p
              className={`flex items-start gap-2 rounded-md border border-bad/70 bg-bad/10 px-3 py-2.5 text-sm font-medium leading-6 text-ink ${
                animate && shown === 3 ? "animate-alarm" : ""
              }`}
            >
              <Siren size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-bad" />
              {scene.alert}
            </p>
          ) : null}
          {shown >= 4 ? (
            <p
              className={`flex items-start gap-2 rounded-md border border-line px-3 py-2.5 text-sm leading-6 text-ink ${
                animate && shown === 4 ? "animate-slide-in" : ""
              }`}
            >
              <Ban size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-amber-300" />
              {scene.action}
            </p>
          ) : null}
          {shown >= 5 ? (
            <p
              className={`flex items-start gap-2 rounded-md border border-accent/60 bg-accent-soft px-3 py-2.5 text-sm font-semibold leading-6 text-ink ${
                animate ? "animate-pop" : ""
              }`}
            >
              <ShieldCheck size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
              {scene.result}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
