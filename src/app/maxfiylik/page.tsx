import type { Metadata } from "next";
import {
  FactList,
  HomeSection,
  PageContainer,
  PageTitle,
  ProseParagraph,
  Stack,
} from "@/components/ui";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { getRequestMessages } from "@/locales/server";

const metaMessages = getMessages();

export const metadata: Metadata = createPageMetadata(
  metaMessages.privacy.title,
  metaMessages.meta.pages.privacy,
);

export default async function PrivacyPage() {
  const t = (await getRequestMessages()).privacy;
  return (
    <PageContainer>
      <Stack gap="lg">
        <PageTitle>{t.title}</PageTitle>
        <ProseParagraph>{t.intro}</ProseParagraph>
        <HomeSection title={t.publicTitle}>
          <FactList items={t.public} />
        </HomeSection>
        <HomeSection title={t.privateTitle}>
          <FactList items={t.private} />
        </HomeSection>
        <HomeSection title={t.neverTitle}>
          <FactList items={t.never} />
        </HomeSection>
      </Stack>
    </PageContainer>
  );
}
