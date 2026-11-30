"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, BookText, Flag, Search, X } from "lucide-react";
import { Badge } from "./Badge";

export type SearchDialogItemKind = "lesson" | "challenge" | "term";

export interface SearchDialogItem {
  id: string;
  kind: SearchDialogItemKind;
  title: string;
  subtitle: string;
  href: string;
  meta?: string;
}

export interface SearchDialogLabels {
  buttonLabel: string;
  title: string;
  placeholder: string;
  empty: string;
  close: string;
  kinds: Record<SearchDialogItemKind, string>;
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[\u2018\u2019'`ʻʼ]/g, "'")
    .trim();
}

function matchItems(items: SearchDialogItem[], query: string, limit = 12): SearchDialogItem[] {
  const q = normalize(query);
  if (!q) {
    return [
      ...items.filter((i) => i.kind === "lesson").slice(0, 4),
      ...items.filter((i) => i.kind === "challenge").slice(0, 4),
      ...items.filter((i) => i.kind === "term").slice(0, 4),
    ].slice(0, limit);
  }
  const scored: { item: SearchDialogItem; score: number }[] = [];
  for (const item of items) {
    const title = normalize(item.title);
    const subtitle = normalize(item.subtitle);
    const meta = normalize(item.meta ?? "");
    if (title.startsWith(q)) scored.push({ item, score: 3 });
    else if (title.includes(q)) scored.push({ item, score: 2 });
    else if (subtitle.includes(q) || meta.includes(q)) scored.push({ item, score: 1 });
  }
  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, "uz"));
  return scored.slice(0, limit).map((s) => s.item);
}

function kindIcon(kind: SearchDialogItemKind) {
  switch (kind) {
    case "lesson":
      return <BookOpen size={16} aria-hidden="true" className="text-accent" />;
    case "challenge":
      return <Flag size={16} aria-hidden="true" className="text-info" />;
    case "term":
      return <BookText size={16} aria-hidden="true" className="text-warn" />;
  }
}

export function SearchDialog({
  open,
  onClose,
  items,
  labels,
}: {
  open: boolean;
  onClose: () => void;
  items: SearchDialogItem[];
  labels: SearchDialogLabels;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => matchItems(items, query, 12), [items, query]);
  const clampedIndex = results.length === 0 ? 0 : Math.min(activeIndex, results.length - 1);

  useEffect(() => {
    if (!open) return;
    requestAnimationFrame(() => inputRef.current?.focus());
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function navigateTo(href: string) {
    setQuery("");
    setActiveIndex(0);
    onClose();
    router.push(href);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (results.length > 0) setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (results.length > 0)
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (event.key === "Enter" && results[clampedIndex]) {
      event.preventDefault();
      navigateTo(results[clampedIndex].href);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-16 sm:pt-24"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={labels.title}
        className="animate-rise w-full max-w-xl overflow-hidden rounded-lg border border-line-strong bg-card shadow-card"
      >
        <div className="flex items-center gap-2.5 border-b border-line bg-deep px-3.5 py-2.5">
          <Search size={18} aria-hidden="true" className="shrink-0 text-accent" />
          <input
            ref={inputRef}
            type="text"
            inputMode="search"
            aria-label={labels.title}
            placeholder={labels.placeholder}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            className="min-h-10 min-w-0 flex-1 bg-transparent text-base text-ink caret-accent placeholder:text-ink-subtle focus-visible:outline-none"
          />
          <button
            type="button"
            aria-label={labels.close}
            onClick={onClose}
            className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-[5px] text-ink-muted hover:bg-card hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-ink-muted">{labels.empty}</p>
          ) : (
            <ul role="listbox" className="flex flex-col gap-1">
              {results.map((item, idx) => {
                const selected = idx === clampedIndex;
                return (
                  <li key={item.id} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => navigateTo(item.href)}
                      className={`flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-[6px] px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
                        selected ? "bg-card-hover text-ink" : "text-ink hover:bg-card-hover"
                      }`}
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-line bg-deep">
                        {kindIcon(item.kind)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-ink">
                          {item.title}
                        </span>
                        <span className="block truncate text-xs text-ink-muted">
                          {item.subtitle}
                        </span>
                      </span>
                      <Badge tone={item.kind === "lesson" ? "accent" : item.kind === "challenge" ? "info" : "neutral"}>
                        {labels.kinds[item.kind]}
                      </Badge>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
