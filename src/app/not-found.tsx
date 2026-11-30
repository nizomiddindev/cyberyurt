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
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";

const t = getMessages().notFound;

export const metadata: Metadata = createPageMetadata(
  `${t.code} — ${t.title}`,
  t.description,
);

export default function NotFound() {
  return (
    <PageContainer>
      <ReadingColumn>
        <Card raised>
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
