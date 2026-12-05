import type { Metadata } from "next";
import { Caption, PageContainer, SectionHeading, Stack } from "@/components/ui";
import {
  CaseCardGrid,
  FeaturedShiftCard,
  ShiftCardGrid,
  TergovPageBanner,
} from "@/components/ui/tergov/TergovHubUI";
import { createPageMetadata } from "@/lib/metadata";
import { getAllCases, getAllShifts, getTergovCounts } from "@/lib/tergov/loader";
import { getMessages } from "@/locales";
import { getRequestMessages, getLocale } from "@/locales/server";

const metaMessages = getMessages();

export const metadata: Metadata = createPageMetadata(
  metaMessages.tergov.title,
  metaMessages.meta.pages.tergov,
);

export default async function TergovHubPage() {
  const locale = await getLocale();
  const t = (await getRequestMessages()).tergov;
  const shifts = getAllShifts(locale);
  const cases = getAllCases(locale);
  const counts = getTergovCounts();
  const featuredShift = shifts[0];

  const stats = [
    { value: String(counts.shifts), label: t.statShifts },
    { value: String(counts.alerts), label: t.statAlerts },
    { value: String(counts.cases), label: t.statCases },
    { value: String(counts.questions), label: t.statQuestions },
  ];

  return (
    <PageContainer>
      <Stack gap="lg">
        <TergovPageBanner
          eyebrow={t.eyebrow}
          title={t.title}
          intro={t.intro}
          stats={stats}
        />

        {featuredShift ? (
          <FeaturedShiftCard shift={featuredShift} labels={t} />
        ) : null}

        <Stack gap="md">
          <SectionHeading>{t.shiftsHeading}</SectionHeading>
          <Caption>{t.shiftsIntro}</Caption>
          <ShiftCardGrid shifts={shifts} labels={t} />
        </Stack>

        <Stack gap="md">
          <SectionHeading>{t.casesHeading}</SectionHeading>
          <Caption>{t.casesIntro}</Caption>
          <CaseCardGrid cases={cases} labels={t} />
        </Stack>
      </Stack>
    </PageContainer>
  );
}
