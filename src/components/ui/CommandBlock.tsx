"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** One command in a box with a copy button; long commands scroll instead of wrapping. */
export function CommandBlock({
  command,
  copyLabel,
  copiedLabel,
}: {
  command: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
    } catch {
      // The browser can block the clipboard; the text is still selectable.
    }
  }

  return (
    <div className="flex min-w-0 items-center gap-2 rounded-md border border-line bg-deep pl-3">
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-2.5 font-mono text-sm text-accent">
        {command}
      </code>
      <button
        type="button"
        onClick={() => void copy()}
        aria-label={copied ? copiedLabel : copyLabel}
        className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
      >
        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}
