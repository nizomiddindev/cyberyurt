import type { ReactNode } from "react";
import { StudyTheme } from "@/components/ui";

// The education section (lessons) uses the light "study mode" theme.
export default function LessonsLayout({ children }: { children: ReactNode }) {
  return <StudyTheme>{children}</StudyTheme>;
}
