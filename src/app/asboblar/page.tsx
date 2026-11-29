import type { Metadata } from "next";
import { Badge, PageContainer, PageTitle, Stack } from "@/components/ui";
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
        <Stack direction="row" gap="sm">
          <PageTitle>{t.title}</PageTitle>
          <Badge>{t.localOnly}</Badge>
        </Stack>
        <ToolBench />
      </Stack>
    </PageContainer>
  );
}
