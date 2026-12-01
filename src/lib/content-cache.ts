/**
 * Reads content (lessons, challenges...) from disk once per server process.
 * Content files cannot change while a deployed site runs, and pages ask for the
 * same list many times. In development and tests it reads the disk every time,
 * so edits are visible at once.
 */
export function cachedContent<T>(load: () => T): () => T {
  let saved: { value: T } | null = null;
  return () => {
    if (process.env.NODE_ENV !== "production") return load();
    saved ??= { value: load() };
    return saved.value;
  };
}

/** Same for lists: every caller gets its own array, so sorting it is safe. */
export function cachedList<T>(load: () => T[]): () => T[] {
  const read = cachedContent(load);
  return () => [...read()];
}
