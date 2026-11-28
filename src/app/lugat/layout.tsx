import type { ReactNode } from "react";
import { StudyTheme } from "@/components/ui";

// The glossary belongs to the education section: light "study mode" theme.
export default function GlossaryLayout({ children }: { children: ReactNode }) {
  return <StudyTheme>{children}</StudyTheme>;
}
