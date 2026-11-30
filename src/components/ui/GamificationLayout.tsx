/** Raised stat tiles on profile pages. */
export function StatGrid({
  items,
}: {
  items: { label: string; value: string | number }[];
}) {
  return (
    <dl className="animate-rise grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col gap-1 rounded-lg border border-line bg-card p-4 shadow-card"
        >
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
            {item.label}
          </dt>
          <dd className="font-display text-2xl font-bold tabular-nums text-ink sm:text-3xl">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
