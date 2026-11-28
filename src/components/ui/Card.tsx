import type { ReactNode } from "react";

export interface CardProps {
  title?: string;
  children: ReactNode;
}

export function Card({ title, children }: CardProps) {
  return (
    <section className="animate-rise rounded-lg border border-line bg-card p-4 sm:p-6">
      {title ? (
        <h2 className="mb-4 font-display text-base font-bold tracking-tight text-ink sm:text-lg">
          {title}
        </h2>
      ) : null}
      {children}
    </section>
  );
}
