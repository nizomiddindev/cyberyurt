import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export interface TileProps {
  name: string;
  icon: ReactNode;
  href?: string;
  onClick?: () => void;
}

/**
 * Category tile: icon + name only (DESIGN.md). Left-aligned like a file card,
 * the corner arrow and a lime top edge appear on hover.
 */
const tileClasses =
  "group relative flex min-h-28 w-full flex-col justify-between gap-6 overflow-hidden rounded-lg border border-line bg-card p-4 text-left text-ink transition-[border-color,background-color] duration-200 before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 hover:border-line-strong hover:bg-card-hover hover:before:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function Tile({ name, icon, href, onClick }: TileProps) {
  const content = (
    <>
      <span className="flex items-start justify-between">
        <span
          aria-hidden="true"
          className="text-ink-muted transition-colors duration-200 group-hover:text-accent [&_svg]:h-6 [&_svg]:w-6"
        >
          {icon}
        </span>
        <ArrowUpRight
          size={18}
          aria-hidden="true"
          className="text-ink-subtle opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent group-hover:opacity-100"
        />
      </span>
      <span className="max-w-full truncate text-[15px] font-semibold">{name}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={tileClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={`${tileClasses} cursor-pointer`}>
      {content}
    </button>
  );
}
