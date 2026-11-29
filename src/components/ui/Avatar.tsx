import { naqshGrid, naqshTone } from "@/lib/gamification/naqsh";

const tones = ["text-accent", "text-ink", "text-ink-muted"] as const;

/** Ornament avatar generated from the username (no uploaded pictures). */
export function Avatar({ username, size = 40 }: { username: string; size?: number }) {
  const grid = naqshGrid(username);
  return (
    <svg
      width={size}
      height={size}
      viewBox="-1 -1 10 10"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={`shrink-0 rounded-md border border-line bg-deep ${tones[naqshTone(username)]}`}
    >
      {grid.flatMap((row, y) =>
        row.map((on, x) =>
          on ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" />
          ) : null,
        ),
      )}
    </svg>
  );
}
