/** Numbers in one panel, divided by hairlines. */
export function StatGrid({
  items,
}: {
  items: { label: string; value: string | number }[];
}) {
  return (
    <dl className="animate-rise grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1 bg-card p-4">
          <dt className="text-xs font-medium text-ink-subtle">{item.label}</dt>
          <dd className="font-mono text-2xl font-semibold tabular-nums text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
