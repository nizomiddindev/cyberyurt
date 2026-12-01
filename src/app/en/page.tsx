import type { Metadata } from "next";
import { HomeStack, PageContainer } from "@/components/ui";
import {
  EnArchitectureSection,
  EnHero,
  EnInsideGrid,
  EnLimitsSection,
  EnSection,
  EnSecurityGrid,
  EnStatsStrip,
  EnTourSection,
  type EnInsideCardItem,
  type EnStatTile,
  type EnTourStepItem,
  type EnUzbekGloss,
} from "@/components/ui/en";
import { EnMiniSocConsole } from "@/components/en/EnMiniSocConsole";
import { siteConfig } from "@/config/site";
import { getEnSocAlerts } from "@/lib/en/alerts";
import { getPlatformStats } from "@/lib/en/stats";
import { getEnPageMessages, getMessages } from "@/locales";

const en = getEnPageMessages();
const ogTitle = `${en.meta.title} · ${siteConfig.siteName}`;
const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: en.meta.ogAlt,
};

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
  alternates: {
    canonical: "/en",
    languages: {
      en: "/en",
      uz: "/",
    },
  },
  openGraph: {
    title: ogTitle,
    description: en.meta.description,
    siteName: siteConfig.siteName,
    locale: "en_US",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description: en.meta.description,
    images: [ogImage],
  },
};

function interpolate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in values ? String(values[key]) : `{${key}}`,
  );
}

export default function EnglishShowcasePage() {
  const uz = getMessages();
  const stats = getPlatformStats();
  const alerts = getEnSocAlerts();

  const countsMap: Record<string, number> = {
    lessons: stats.lessons,
    paths: stats.paths,
    glossary: stats.glossaryTerms,
    challenges: stats.challenges,
    categories: stats.challengeCategories,
    shifts: stats.tergovShifts,
    alerts: stats.tergovAlerts,
    cases: stats.tergovCases,
    questions: stats.tergovQuestions,
    qopqon: stats.qopqonMessages,
    commands: stats.shellCommands,
    tools: stats.browserTools,
    badges: stats.badges,
  };

  // Section 2: Real numbers computed directly from repository loaders.
  const statTiles: EnStatTile[] = [
    {
      value: stats.lessons,
      label: en.stats.items.lessons.label,
      detail: interpolate(en.stats.items.lessons.detail, countsMap),
    },
    {
      value: stats.challenges,
      label: en.stats.items.challenges.label,
      detail: interpolate(en.stats.items.challenges.detail, countsMap),
    },
    {
      value: stats.glossaryTerms,
      label: en.stats.items.glossary.label,
      detail: en.stats.items.glossary.detail,
    },
    {
      value: stats.tergovAlerts,
      label: en.stats.items.socAlerts.label,
      detail: interpolate(en.stats.items.socAlerts.detail, countsMap),
    },
    {
      value: stats.tergovCases,
      label: en.stats.items.cases.label,
      detail: interpolate(en.stats.items.cases.detail, countsMap),
    },
    {
      value: stats.qopqonMessages,
      label: en.stats.items.qopqon.label,
      detail: en.stats.items.qopqon.detail,
    },
    {
      value: stats.shellCommands,
      label: en.stats.items.shell.label,
      detail: en.stats.items.shell.detail,
    },
    {
      value: stats.browserTools,
      label: en.stats.items.tools.label,
      detail: en.stats.items.tools.detail,
    },
  ];

  // Section 4: What is inside.
  const insideItems: EnInsideCardItem[] = [
    {
      icon: "lessons",
      title: en.inside.items.lessons.title,
      description: interpolate(en.inside.items.lessons.description, countsMap),
      linkLabel: en.inside.items.lessons.linkLabel,
      href: en.inside.items.lessons.href,
    },
    {
      icon: "challenges",
      title: en.inside.items.challenges.title,
      description: interpolate(en.inside.items.challenges.description, countsMap),
      linkLabel: en.inside.items.challenges.linkLabel,
      href: en.inside.items.challenges.href,
    },
    {
      icon: "tergov",
      title: en.inside.items.tergov.title,
      description: interpolate(en.inside.items.tergov.description, countsMap),
      linkLabel: en.inside.items.tergov.linkLabel,
      href: en.inside.items.tergov.href,
    },
    {
      icon: "qopqon",
      title: en.inside.items.qopqon.title,
      description: interpolate(en.inside.items.qopqon.description, countsMap),
      linkLabel: en.inside.items.qopqon.linkLabel,
      href: en.inside.items.qopqon.href,
    },
    {
      icon: "tools",
      title: en.inside.items.tools.title,
      description: interpolate(en.inside.items.tools.description, countsMap),
      linkLabel: en.inside.items.tools.linkLabel,
      href: en.inside.items.tools.href,
    },
    {
      icon: "ranking",
      title: en.inside.items.ranking.title,
      description: interpolate(en.inside.items.ranking.description, countsMap),
      linkLabel: en.inside.items.ranking.linkLabel,
      href: en.inside.items.ranking.href,
    },
  ];

  // Section 5: Uzbek labels pulled directly from src/locales/uz.json so they always match.
  const uzLabelByKey: Record<string, string> = {
    learn: uz.nav.learn,
    practice: uz.nav.practice,
    tergov: uz.nav.tergov,
    compete: uz.nav.compete,
    hujum: uz.tergov.verdicts.hujum,
    yolgon: uz.tergov.verdicts.yolgon,
    checkAnswer: uz.lessons.checkAnswer,
    simplerButton: uz.lessons.simplerButton,
    nextStep: uz.lessons.nextStep,
    play: uz.scenes.play,
    loadIntoTerminal: uz.ctf.loadIntoTerminal,
    openingStart: uz.tergov.shift.openingStart,
    danger: uz.qopqon.danger,
    safe: uz.qopqon.safe,
  };

  const translations = en.tour.labelTranslations as Record<string, string>;

  const toGloss = (key: string): EnUzbekGloss => ({
    uz: uzLabelByKey[key] ?? key,
    en: translations[key] ?? key,
  });

  const tourSteps: EnTourStepItem[] = en.tour.steps.map((step, idx) => ({
    number: idx + 1,
    title: step.title,
    description: step.description,
    href: step.href,
    linkLabel: step.linkLabel,
    labels: step.labelKeys.map(toGloss),
  }));

  const tourGlossary: EnUzbekGloss[] = en.tour.glossaryOrder.map(toGloss);

  // Section 7: Architecture rows.
  const architectureRows = [
    { label: en.architecture.stackLabel, text: en.architecture.stackLine },
    { label: en.architecture.testingLabel, text: en.architecture.testingLine },
    { label: en.architecture.aiLabel, text: en.architecture.aiStatement },
  ];

  return (
    <PageContainer>
      <div lang="en">
        <HomeStack>
          {/* 1. Hero */}
          <EnHero
            eyebrow={en.hero.eyebrow}
            title={en.hero.title}
            problemSentence={en.hero.problemSentence}
            answerSentence={en.hero.answerSentence}
            etymology={en.hero.etymology}
            primaryCta={en.hero.primaryCta}
            primaryHref="#try-soc"
            secondaryCta={en.hero.secondaryCta}
            secondaryHref={en.hero.githubHref}
            artLabel={en.hero.artLabel}
          />

          {/* 2. Real-number strip */}
          <EnStatsStrip ariaLabel={en.stats.ariaLabel} items={statTiles} />

          {/* 3. Try it in English */}
          <EnSection id="try-soc" heading={en.soc.heading} intro={en.soc.intro}>
            <EnMiniSocConsole alerts={alerts} labels={en.soc} />
          </EnSection>

          {/* 4. What is inside */}
          <EnSection heading={en.inside.heading} intro={en.inside.intro}>
            <EnInsideGrid items={insideItems} />
          </EnSection>

          {/* 5. Guided tour for non-Uzbek readers */}
          <EnSection heading={en.tour.heading} intro={en.tour.intro}>
            <EnTourSection
              stepPrefix={en.tour.stepPrefix}
              labelsMeetHeading={en.tour.labelsMeetHeading}
              glossaryHeading={en.tour.glossaryHeading}
              glossaryIntro={en.tour.glossaryIntro}
              steps={tourSteps}
              glossary={tourGlossary}
            />
          </EnSection>

          {/* 6. Security decisions */}
          <EnSection heading={en.security.heading} intro={en.security.intro}>
            <EnSecurityGrid
              threatLabel={en.security.threatLabel}
              actionLabel={en.security.actionLabel}
              whyLabel={en.security.whyLabel}
              items={en.security.items}
            />
          </EnSection>

          {/* 7. How it is built */}
          <EnSection heading={en.architecture.heading} intro={en.architecture.intro}>
            <EnArchitectureSection
              diagramLabel={en.architecture.diagramLabel}
              diagram={en.architecture.diagram}
              rows={architectureRows}
            />
          </EnSection>

          {/* 8. Limits and next steps */}
          <EnSection heading={en.limits.heading} intro={en.limits.intro}>
            <EnLimitsSection items={en.limits.items} />
          </EnSection>
        </HomeStack>
      </div>
    </PageContainer>
  );
}
