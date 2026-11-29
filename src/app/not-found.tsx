import type { Metadata } from "next";
import {
  Badge,
  Caption,
  Card,
  LinkButton,
  PageContainer,
  PageTitle,
  ReadingColumn,
  Stack,
} from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getMessages } from "@/locales";

const t = getMessages().notFound;

export const metadata: Metadata = {
  title: `${t.code} · ${siteConfig.siteName}`,
};

export default function NotFound() {
  return (
    <PageContainer>
      <ReadingColumn>
        <Card>
          <Stack gap="md">
            <Stack direction="row" gap="sm">
              <Badge tone="accent">{t.code}</Badge>
            </Stack>
            <PageTitle>{t.title}</PageTitle>
            <Caption>{t.description}</Caption>
            <Stack direction="row" gap="sm">
              <LinkButton href="/" variant="primary">
                {t.home}
              </LinkButton>
              <LinkButton href="/mashq" variant="secondary">
                {t.practice}
              </LinkButton>
            </Stack>
          </Stack>
        </Card>
      </ReadingColumn>
    </PageContainer>
  );
}
