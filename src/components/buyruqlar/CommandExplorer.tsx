"use client";

import { useMemo, useState } from "react";
import {
  Button,
  CommandRowList,
  EmptyState,
  SearchInput,
  SectionHeading,
  Stack,
} from "@/components/ui";
import {
  COMMAND_GROUPS,
  type CommandCheatsheetItem,
  type CommandGroup,
} from "@/lib/buyruqlar/types";
import { useMessages } from "@/locales/client";

export interface CommandExplorerProps {
  items: CommandCheatsheetItem[];
}

export function CommandExplorer({ items }: CommandExplorerProps) {
  const messages = useMessages();
  const t = messages.commands;
  const [query, setQuery] = useState("");

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            item.summary.toLowerCase().includes(q) ||
            item.example.toLowerCase().includes(q),
        )
      : items;

    const map = new Map<CommandGroup, CommandCheatsheetItem[]>();
    for (const group of COMMAND_GROUPS) {
      const list = filtered.filter((item) => item.group === group);
      if (list.length > 0) map.set(group, list);
    }
    return map;
  }, [items, query]);

  return (
    <Stack gap="lg">
      <SearchInput
        label={t.searchLabel}
        placeholder={t.searchPlaceholder}
        clearLabel={messages.ui.close}
        value={query}
        onChange={setQuery}
      />

      {grouped.size === 0 ? (
        <EmptyState
          message={t.empty}
          action={
            <Button variant="secondary" onClick={() => setQuery("")}>
              {t.clearSearch}
            </Button>
          }
        />
      ) : (
        Array.from(grouped.entries()).map(([group, groupItems]) => (
          <Stack key={group} gap="sm">
            <SectionHeading>{t.groups[group]}</SectionHeading>
            <CommandRowList
              items={groupItems}
              emptyOutputLabel={t.emptyOutput}
            />
          </Stack>
        ))
      )}
    </Stack>
  );
}
