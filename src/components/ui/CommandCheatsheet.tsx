import type { CommandCheatsheetItem } from "@/lib/buyruqlar/types";

export interface CommandRowListProps {
  items: CommandCheatsheetItem[];
  emptyOutputLabel: string;
}

/** Divided-row panel of terminal commands with their example and real output. */
export function CommandRowList({ items, emptyOutputLabel }: CommandRowListProps) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-card shadow-card">
      {items.map((item) => (
        <div
          key={item.name}
          className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:px-5"
        >
          <div className="min-w-0 flex-1 space-y-1">
            <h3 className="font-mono text-base font-semibold text-accent">
              {item.name}
            </h3>
            <p className="max-w-[60ch] text-sm leading-6 text-ink-muted">
              {item.summary}
            </p>
          </div>
          <div className="w-full shrink-0 overflow-x-auto rounded-md border border-line bg-deep px-3 py-2.5 font-mono text-xs leading-5 sm:w-96">
            <div className="whitespace-pre text-ink">
              <span className="select-none text-accent">$ </span>
              {item.example}
            </div>
            {item.output ? (
              <pre className="mt-1 whitespace-pre text-ink-muted">{item.output}</pre>
            ) : (
              <div className="mt-1 text-ink-subtle">{emptyOutputLabel}</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
