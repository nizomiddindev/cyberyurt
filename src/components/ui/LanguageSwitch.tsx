import { Languages } from "lucide-react";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * EN / UZ button in the header. Shows the language it switches TO.
 * `lang` is that language, so screen readers pronounce the label correctly.
 */
export function LanguageSwitchButton({
  label,
  ariaLabel,
  lang,
  pending = false,
  onClick,
}: {
  label: string;
  ariaLabel: string;
  lang: string;
  pending?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={pending}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={`inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-[5px] border border-line-strong bg-deep/60 px-2.5 font-mono text-xs font-bold tracking-[0.06em] text-ink transition-colors hover:border-ink-subtle hover:bg-card disabled:cursor-wait disabled:opacity-60 lg:h-9 ${focusRing}`}
    >
      <Languages size={15} aria-hidden="true" className="text-accent" />
      <span lang={lang}>{label}</span>
    </button>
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
