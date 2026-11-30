import type { ReactNode } from "react";

export interface CardProps {
  title?: string;
  raised?: boolean;
  children: ReactNode;
}

export function Card({ title, raised = false, children }: CardProps) {
  return (
    <section
      className={`animate-rise rounded-lg border border-line bg-card p-5 sm:p-6 ${
        raised ? "shadow-card" : ""
      }`}
    >
      {title ? (
        <h2 className="mb-4 font-display text-xl font-bold leading-snug tracking-tight text-ink">
          {title}
        </h2>
      ) : null}
      {children}
    </section>
  );
}
