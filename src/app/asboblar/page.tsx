import type { Metadata } from "next";
import { Caption, PageContainer, PageTitle, Stack } from "@/components/ui";
import { ToolBench } from "@/components/tools/ToolBench";
import { siteConfig } from "@/config/site";
import { getMessages } from "@/locales";

const t = getMessages().tools;

export const metadata: Metadata = {
  title: `${t.title} · ${siteConfig.siteName}`,
};

export default function ToolsPage() {
  return (
    <PageContainer>
      <Stack gap="md">
        <Stack gap="sm">
          <PageTitle>{t.title}</PageTitle>
          <Caption>{t.localOnly}</Caption>
        </Stack>
        <ToolBench />
      </Stack>
    </PageContainer>
  );
}
