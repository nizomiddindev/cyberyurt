"use client";

import { ChevronRight, FileText, Folder, FolderOpen, HardDrive } from "lucide-react";
import { pathSegments, type PathScene } from "@/lib/lessons/scenes";
import type { StageProps } from "@/components/ui/scenes/shared";

/**
 * Walks a path one folder per beat: the folder opens, the next one appears,
 * and the address bar below builds the full path while the current part is
 * highlighted and explained.
 */
export function PathStage({ scene, shown, animate }: StageProps & { scene: PathScene }) {
  const segments = pathSegments(scene.path);
  const current = Math.max(0, shown - 1);
  const note = shown > 0 ? scene.notes[segments[current]] : undefined;

  return (
    <div className="flex flex-col gap-6 bg-deep px-4 py-8 sm:px-6 sm:py-10">
      {/* Folder chain */}
      <ol className="flex flex-wrap items-center justify-center gap-x-1 gap-y-3">
        {segments.slice(0, shown).map((seg, i) => {
          const isRoot = i === 0;
          const isFile = i === segments.length - 1 && !isRoot;
          const isCurrent = i === current;
          const Icon = isRoot ? HardDrive : isFile ? FileText : isCurrent ? Folder : FolderOpen;
          return (
            <li
              key={`${seg}-${i}`}
              className={`flex items-center gap-1 ${animate && isCurrent ? "animate-slide-in" : ""}`}
            >
              {i > 0 ? (
                <ChevronRight size={16} aria-hidden="true" className="text-ink-subtle" />
              ) : null}
              <span
                className={`flex flex-col items-center gap-1.5 rounded-md border px-3 py-2.5 transition-colors duration-300 ${
                  isCurrent ? "border-accent bg-accent-soft text-ink" : "border-line bg-card text-ink-muted"
                }`}
              >
                <Icon
                  size={26}
                  aria-hidden="true"
                  className={isCurrent ? "text-accent" : "text-ink-subtle"}
                />
                <span className="font-mono text-xs">{seg}</span>
              </span>
            </li>
          );
        })}
      </ol>

      {/* Address bar building the full path */}
      <div className="mx-auto w-full max-w-lg rounded-md border border-line-strong bg-card px-4 py-3">
        <div className="min-h-7 break-all font-mono text-lg sm:text-xl">
          {segments.slice(0, shown).map((seg, i) => {
            const isCurrent = i === current;
            const text = i === 0 ? "/" : `${i > 1 ? "/" : ""}${seg}`;
            return (
              <span
                key={`${seg}-${i}`}
                className={
                  isCurrent
                    ? `rounded-sm bg-accent-soft px-0.5 text-accent ${animate ? "animate-pop" : ""}`
                    : "text-ink"
                }
              >
                {text}
              </span>
            );
          })}
          {shown < segments.length ? (
            <span aria-hidden="true" className="animate-blink ml-0.5 inline-block h-5 w-2 translate-y-0.5 bg-accent" />
          ) : null}
        </div>
      </div>

      {/* What the current part means */}
      <p
        key={current}
        className={`mx-auto min-h-6 max-w-lg text-center text-sm leading-6 text-ink-muted ${
          animate ? "animate-rise" : ""
        }`}
      >
        {note ?? ""}
      </p>
    </div>
  );
}
