import type { ReactNode } from "react";

/**
 * Education section wrapper: switches everything inside to "study mode"
 * (paper background, ink text, green pen accent, lime highlighter).
 * Tokens live in theme.css (.theme-study). The header outside stays dark.
 */
export function StudyTheme({ children }: { children: ReactNode }) {
  return <div className="theme-study flex flex-1 flex-col">{children}</div>;
}
