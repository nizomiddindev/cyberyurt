"use client";

import { useMemo, useState } from "react";
import {
  Button,
  EmptyState,
  GlossaryCard,
  Input,
  Stack,
} from "@/components/ui";
import type { GlossaryEntry } from "@/lib/lessons/types";
import { useMessages } from "@/locales/client";

export function GlossaryBrowser({ entries }: { entries: GlossaryEntry[] }) {
  const messages = useMessages();
  const t = messages.glossary;
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (entry) =>
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        entry.slug.toLowerCase().includes(q),
    );
  }, [entries, query]);

  return (
    <Stack gap="md">
      <Input
        id="glossary-search"
        label={t.searchLabel}
        placeholder={t.searchPlaceholder}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      {filtered.length === 0 ? (
        <EmptyState
          message={t.empty}
          action={
            <Button variant="secondary" onClick={() => setQuery("")}>
              {t.clearSearch}
            </Button>
          }
        />
      ) : (
        <Stack gap="sm">
          {filtered.map((entry) => (
            <div key={entry.slug} id={entry.slug} className="scroll-mt-24">
              <GlossaryCard
                term={entry.term}
                definition={entry.definition}
                analogy={entry.analogy}
                analogyLabel={t.analogyLabel}
              />
            </div>
          ))}
        </Stack>
      )}
    </Stack>
  );
}
