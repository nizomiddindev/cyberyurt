"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string;
}

/** Accessible FAQ accordion used on Guest Home. */
export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-card shadow-card">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="border-b border-line last:border-b-0">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-card-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:px-6"
            >
              <span className="font-display text-base font-bold text-ink sm:text-[17px]">
                {item.q}
              </span>
              <ChevronDown
                size={18}
                aria-hidden="true"
                className={`shrink-0 text-ink-muted transition-transform duration-150 ${
                  isOpen ? "rotate-180 text-accent" : ""
                }`}
              />
            </button>
            {isOpen ? (
              <div className="animate-rise border-t border-line/70 bg-deep/45 px-5 py-4 sm:px-6">
                <p className="max-w-[70ch] text-base leading-7 text-ink-muted">
                  {item.a}
                </p>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
