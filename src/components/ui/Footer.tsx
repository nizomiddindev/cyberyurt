import Link from "next/link";
import { Tent } from "lucide-react";

export interface FooterGroup {
  title: string;
  links: { href: string; label: string }[];
}

/** Bottom of every page: links and the one rule of the platform. */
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
    <footer className="mt-auto border-t border-line bg-deep pb-[var(--bottom-nav-h)]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-10 sm:grid-cols-[minmax(0,1.6fr)_1fr_1fr] sm:gap-12">
        <div className="col-span-2 flex flex-col gap-3 sm:col-span-1">
          <span className="inline-flex items-center gap-2 font-display text-[15px] font-bold tracking-tight text-ink">
            <Tent size={20} strokeWidth={2.25} aria-hidden="true" className="text-accent" />
            {brandName}
          </span>
          <p className="max-w-[46ch] text-sm leading-6 text-ink-muted">{rule}</p>
        </div>
        {groups.map((group) => (
          <nav key={group.title} aria-label={group.title} className="flex flex-col">
            <span className="pb-1 text-sm font-semibold text-ink">{group.title}</span>
            {group.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center text-sm text-ink-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent sm:min-h-9"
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
    <dl className="overflow-hidden rounded-lg border border-line bg-card">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col gap-1 border-b border-line px-4 py-4 last:border-b-0 sm:flex-row sm:gap-6 sm:px-6"
        >
          <dt className="text-[15px] font-semibold text-ink sm:w-56 sm:shrink-0">{item.label}</dt>
          <dd className="text-[15px] leading-7 text-ink-muted">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
