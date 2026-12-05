import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageContainer, SplitSkeleton } from "@/components/ui";
import { CaseInvestigationRunner } from "@/components/tergov/CaseInvestigationRunner";
import { getAllLessons } from "@/lib/lessons/loader";
import { createPageMetadata } from "@/lib/metadata";
import { getAllCases, getCaseBySlug } from "@/lib/tergov/loader";
import { getMessages } from "@/locales";
import { getRequestMessages, getLocale } from "@/locales/server";

export function generateStaticParams() {
  return getAllCases().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const messages = getMessages();
  const item = getCaseBySlug(slug);
  if (!item) {
    return createPageMetadata(messages.tergov.title, messages.meta.pages.tergov);
  }
  return createPageMetadata(
    item.title,
    `${item.title} — ${messages.meta.pages.tergovCaseSuffix}`,
  );
}

async function TergovCaseView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const locale = await getLocale();
  const { slug } = await params;
  const item = getCaseBySlug(slug, locale);
  if (!item) notFound();

  const allCases = getAllCases(locale);
  const currentIdx = allCases.findIndex((c) => c.slug === item.slug);
  const nextRaw =
    currentIdx >= 0 && currentIdx < allCases.length - 1
      ? allCases[currentIdx + 1]
      : null;
  const nextCase = nextRaw ? { slug: nextRaw.slug, title: nextRaw.title } : null;

  const messages = await getRequestMessages();
  const lessonTitles = Object.fromEntries(
    getAllLessons(locale).map((lesson) => [lesson.id, lesson.title]),
  );

  return (
    <CaseInvestigationRunner
      item={item}
      lessonTitles={lessonTitles}
      nextCase={nextCase}
      labels={{
        backToHub: messages.tergov.backToHub,
        matchesCount: messages.tergov.shift.matchesCount,
        case: messages.tergov.case,
      }}
    />
  );
}

export default async function TergovCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const messages = await getRequestMessages();

  return (
    <Suspense
      fallback={
        <PageContainer>
          <SplitSkeleton label={messages.auth.loading} />
        </PageContainer>
      }
    >
      <TergovCaseView params={params} />
    </Suspense>
  );
}
