import Link from "next/link";
import { Tent } from "lucide-react";

export interface FooterGroup {
  title: string;
  links: { href: string; label: string }[];
}

/** 4-column dark footer at the bottom of every page. */
export function Footer({
  brandName,
  rule,
  groups,
}: {
  brandName: string;
  rule: string;
  groups: FooterGroup[];
}) {
  return (
    <footer className="mt-auto border-t border-line bg-header/45 pb-[var(--bottom-nav-h)]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1.6fr)_1fr_1fr_1fr] lg:gap-10">
        <div className="col-span-2 flex flex-col gap-3 lg:col-span-1">
          <span className="inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-ink">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-line-strong bg-deep text-accent">
              <Tent size={18} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span>{brandName}</span>
          </span>
          <p className="max-w-[44ch] text-sm leading-6 text-ink-muted">{rule}</p>
        </div>

        {groups.map((group) => (
          <nav key={group.title} aria-label={group.title} className="flex flex-col">
            <span className="pb-2 font-display text-sm font-bold text-ink">
              {group.title}
            </span>
            {group.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 sm:min-h-8 items-center text-sm text-ink-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
    </footer>
  );
}

/** Facts in rows: what it is on the left, the explanation on the right. */
export function FactList({ items }: { items: { label: string; text: string }[] }) {
  return (
    <dl className="overflow-hidden rounded-lg border border-line bg-card shadow-card">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col gap-1 border-b border-line px-5 py-4 last:border-b-0 sm:flex-row sm:gap-6 sm:px-6"
        >
          <dt className="text-base font-semibold text-ink sm:w-56 sm:shrink-0">
            {item.label}
          </dt>
          <dd className="max-w-[70ch] text-base leading-7 text-ink-muted">
            {item.text}
          </dd>
        </div>
      ))}
    </dl>
  );
}
