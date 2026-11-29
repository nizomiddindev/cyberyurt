import type { Metadata } from "next";
import {
  FactList,
  HomeSection,
  PageContainer,
  PageTitle,
  ProseParagraph,
  Stack,
} from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getMessages } from "@/locales";

const t = getMessages().privacy;

export const metadata: Metadata = {
  title: `${t.title} · ${siteConfig.siteName}`,
};

export default function PrivacyPage() {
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
