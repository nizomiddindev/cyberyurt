import type { Metadata } from "next";
import { Caption, PageContainer, PageTitle, Stack } from "@/components/ui";
import { CommandExplorer } from "@/components/buyruqlar/CommandExplorer";
import { getBuyruqlar } from "@/lib/buyruqlar/loader";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages, getLocale } from "@/locales/server";

const metaMessages = getMessages();

export const metadata: Metadata = createPageMetadata(
  metaMessages.commands.title,
  metaMessages.meta.pages.commands,
);

export default async function CommandsPage() {
  const locale = await getLocale();
  const t = (await getRequestMessages()).commands;
  const items = getBuyruqlar(locale);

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
