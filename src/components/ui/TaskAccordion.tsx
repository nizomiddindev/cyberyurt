"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export interface TaskAccordionProps {
  title: string;
  badge?: ReactNode;
  defaultOpen?: boolean;
  children: ReactNode;
}

/** "Vazifa 1: Fayl va papka" -> label "Vazifa 1" + heading "Fayl va papka". */
function splitTaskTitle(title: string): { label: string | null; heading: string } {
  const match = title.match(/^([^:]{1,24}\d+)\s*:\s*(.+)$/);
  return match ? { label: match[1], heading: match[2] } : { label: null, heading: title };
}

export function TaskAccordion({
  title,
  badge,
  defaultOpen = false,
  children,
}: TaskAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const { label, heading } = splitTaskTitle(title);

  return (
    <div
      className={`overflow-hidden rounded-lg border bg-card transition-colors ${
        open ? "border-line-strong" : "border-line"
      }`}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`relative flex min-h-16 w-full items-center justify-between gap-3 px-4 py-3 text-left text-ink transition-colors cursor-pointer before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-accent before:transition-opacity focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:px-5 ${
          open ? "bg-card-hover before:opacity-100" : "hover:bg-card-hover before:opacity-0"
        }`}
      >
        <span className="flex min-w-0 flex-col gap-0.5">
          {label ? (
            <span className="font-mono text-xs text-ink-subtle">{label}</span>
          ) : null}
          <span className="text-base font-semibold">{heading}</span>
        </span>
        <span className="flex shrink-0 items-center gap-3">
          {badge}
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`text-ink-subtle transition-transform duration-200 ${
              open ? "rotate-180 text-accent" : ""
            }`}
          />
        </span>
      </button>
      {open ? (
        <div className="animate-rise border-t border-line px-4 py-5 text-sm text-ink sm:px-5">
          {children}
        </div>
      ) : null}
    </div>
  );
}
