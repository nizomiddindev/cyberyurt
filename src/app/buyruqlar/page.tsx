import type { Metadata } from "next";
import { Caption, PageContainer, PageTitle, Stack } from "@/components/ui";
import { CommandExplorer } from "@/components/buyruqlar/CommandExplorer";
import { siteConfig } from "@/config/site";
import { getBuyruqlar } from "@/lib/buyruqlar/loader";
import { getMessages } from "@/locales";

const t = getMessages().commands;

export const metadata: Metadata = {
  title: `${t.title} · ${siteConfig.siteName}`,
  description: t.intro,
};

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
