"use client";

import { Search, X } from "lucide-react";

/** Search box with a hidden label and a clear button. */
export function SearchInput({
  label,
  placeholder,
  clearLabel,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  clearLabel: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex min-h-11 sm:min-h-9 w-full items-center gap-2 rounded-[5px] border border-line bg-deep px-3 transition-colors focus-within:border-accent/70 sm:max-w-xs">
      <Search size={16} aria-hidden="true" className="shrink-0 text-ink-subtle" />
      <input
        type="text"
        inputMode="search"
        aria-label={label}
        placeholder={placeholder}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-w-0 flex-1 bg-transparent py-1.5 text-base sm:text-sm text-ink caret-accent placeholder:text-ink-subtle focus-visible:outline-none"
      />
      {value ? (
        <button
          type="button"
          aria-label={clearLabel}
          onClick={() => onChange("")}
          className="-mr-2 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-ink-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
        >
          <X size={16} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
