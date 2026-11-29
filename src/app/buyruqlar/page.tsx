import type { Metadata } from "next";
import { Caption, PageContainer, PageTitle, Stack } from "@/components/ui";
import { CommandExplorer } from "@/components/buyruqlar/CommandExplorer";
import { getBuyruqlar } from "@/lib/buyruqlar/loader";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";

const messages = getMessages();
const t = messages.commands;

export const metadata: Metadata = createPageMetadata(
  t.title,
  messages.meta.pages.commands,
);

export default function CommandsPage() {
  const items = getBuyruqlar();

  return (
    <PageContainer>
      <Stack gap="lg">
        <Stack gap="sm">
          <PageTitle>{t.title}</PageTitle>
          <Caption>{t.intro}</Caption>
        </Stack>
        <CommandExplorer items={items} />
      </Stack>
    </PageContainer>
  );
}
