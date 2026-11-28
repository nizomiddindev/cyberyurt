"use client";

import { AppWindow, FileText, ScanSearch } from "lucide-react";
import { splitFileName, type FileScene } from "@/lib/lessons/scenes";
import type { StageProps } from "@/components/ui/scenes/shared";

/**
 * File "scanner" in 4 beats:
 * 1. the file looks like a document,
 * 2. a scan line reads the name,
 * 3. the name splits: fake extension struck out, real extension marked,
 * 4. the icon flips to what the file really is.
 */
export function FileStage({ scene, shown, animate, labels }: StageProps & { scene: FileScene }) {
  const { base, fake, ext } = splitFileName(scene.name);
  const fakeType = (fake[0] ?? ext).replace(".", "").toUpperCase();
  const realType = ext.replace(".", "").toUpperCase();
  const scanning = shown === 2;
  const split = shown >= 3;
  const revealed = shown >= 4;

  return (
    <div className="flex flex-col items-center gap-6 bg-deep px-4 py-8 sm:py-10">
      {/* Icon: document first, real program at the end */}
      <div
        key={revealed ? "real" : "fake"}
        className={`relative flex h-28 w-24 flex-col items-center justify-center gap-2 rounded-md border-2 ${
          revealed ? "border-bad bg-bad/10 text-bad" : "border-line-strong bg-card text-ink-muted"
        } ${revealed && animate ? "animate-flip" : ""} ${animate && shown === 1 ? "animate-pop" : ""}`}
      >
        {revealed ? <AppWindow size={36} aria-hidden="true" /> : <FileText size={36} aria-hidden="true" />}
        <span
          className={`rounded-sm px-1.5 py-0.5 font-mono text-xs font-bold ${
            revealed ? "bg-bad text-page" : "bg-ink text-page"
          }`}
        >
          {revealed ? realType : fakeType}
        </span>
      </div>

      {/* File name: whole, scanned, then split into parts */}
      <div className="relative w-full max-w-md">
        {!split ? (
          <div className="relative overflow-hidden rounded-md border border-line bg-card px-4 py-3 text-center">
            <span className="break-all font-mono text-lg text-ink sm:text-xl">{scene.name}</span>
            {scanning && animate ? (
              <span
                aria-hidden="true"
                className="animate-scan pointer-events-none absolute inset-y-0 left-0 w-1/4 border-r-2 border-accent bg-accent/15"
              />
            ) : null}
          </div>
        ) : (
          <div className="flex flex-wrap items-start justify-center gap-2">
            <span className={`flex flex-col items-center gap-1 ${animate && shown === 3 ? "animate-slide-in" : ""}`}>
              <span className="rounded-md border border-line bg-card px-3 py-2 font-mono text-lg text-ink">
                {base}
              </span>
            </span>
            {fake.map((part, i) => (
              <span
                key={`${part}-${i}`}
                className={`flex flex-col items-center gap-1 ${animate && shown === 3 ? "animate-slide-in" : ""}`}
                style={{ animationDelay: `${150 + i * 120}ms` }}
              >
                <span className="rounded-md border border-dashed border-line-strong bg-card px-3 py-2 font-mono text-lg text-ink-subtle line-through decoration-2">
                  {part}
                </span>
                <span className="font-mono text-[11px] text-ink-subtle">{labels.fakePart}</span>
              </span>
            ))}
            <span
              className={`flex flex-col items-center gap-1 ${animate && shown === 3 ? "animate-slide-in" : ""}`}
              style={{ animationDelay: `${300 + fake.length * 120}ms` }}
            >
              <span className="rounded-md border-2 border-bad bg-bad/15 px-3 py-2 font-mono text-lg font-bold text-bad">
                {ext}
              </span>
              <span className="font-mono text-[11px] font-semibold text-bad">{labels.realExt}</span>
            </span>
          </div>
        )}
      </div>

      {/* Captions: what it looks like vs what it really is */}
      <div className="flex w-full max-w-md flex-col gap-2">
        {shown >= 1 ? (
          <div
            className={`flex items-center justify-between gap-3 rounded-md border px-3 py-2 text-sm ${
              revealed ? "border-line text-ink-subtle line-through" : "border-line-strong text-ink"
            } ${animate && shown === 1 ? "animate-rise" : ""}`}
          >
            <span className="font-mono text-xs uppercase tracking-wider text-ink-subtle">{labels.looks}</span>
            <span className="font-medium">{scene.looks}</span>
          </div>
        ) : null}
        {shown >= 2 && scene.note ? (
          <p
            className={`flex items-start gap-2 text-sm leading-6 text-ink-muted ${
              animate && shown === 2 ? "animate-rise" : ""
            }`}
          >
            <ScanSearch size={16} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
            {scene.note}
          </p>
        ) : null}
        {revealed ? (
          <div
            className={`flex items-center justify-between gap-3 rounded-md border-2 border-bad bg-bad/10 px-3 py-2 text-sm text-ink ${
              animate ? "animate-pop" : ""
            }`}
          >
            <span className="font-mono text-xs uppercase tracking-wider text-bad">{labels.really}</span>
            <span className="font-semibold">{scene.really}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
