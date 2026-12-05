import { Languages } from "lucide-react";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export interface LanguageSwitchOption {
  code: string;
  label: string;
  /** Read by screen readers, in that language ("Switch to English"). */
  ariaLabel: string;
}

/** "EN | UZ" in the header: both always visible, the current one is green. */
export function LanguageSwitch({
  options,
  current,
  pending = false,
  onSelect,
}: {
  options: LanguageSwitchOption[];
  current: string;
  pending?: boolean;
  onSelect: (code: string) => void;
}) {
  return (
    <div className="flex h-11 items-center font-mono text-sm font-bold tracking-[0.06em] lg:h-9">
      {options.map((option, index) => {
        const active = option.code === current;
        return (
          <span key={option.code} className="flex items-center">
            {index > 0 ? (
              <span aria-hidden="true" className="px-0.5 text-ink-subtle">
                |
              </span>
            ) : null}
            <button
              type="button"
              lang={option.code}
              aria-label={option.ariaLabel}
              aria-pressed={active}
              disabled={pending}
              onClick={() => {
                if (!active) onSelect(option.code);
              }}
              className={`flex h-11 min-w-9 cursor-pointer items-center justify-center rounded-[4px] px-1.5 transition-colors disabled:cursor-wait lg:h-9 ${
                active ? "text-accent" : "text-ink-subtle hover:text-ink"
              } ${focusRing}`}
            >
              {option.label}
            </button>
          </span>
        );
      })}
    </div>
  );
}

/** Thin line under the header while the interface is in English. */
export function LanguageNoteBar({ text }: { text: string }) {
  return (
    <div className="border-b border-line bg-deep">
      <p className="mx-auto flex max-w-[1280px] items-center gap-2 px-4 py-2 text-sm text-ink-muted sm:px-6">
        <Languages size={15} aria-hidden="true" className="shrink-0 text-info" />
        <span>{text}</span>
      </p>
    </div>
  );
}
