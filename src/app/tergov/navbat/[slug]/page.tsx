import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageContainer, SplitSkeleton } from "@/components/ui";
import { SocShiftRunner } from "@/components/tergov/SocShiftRunner";
import { getAllLessons } from "@/lib/lessons/loader";
import { createPageMetadata } from "@/lib/metadata";
import { getAllShifts, getShiftBySlug } from "@/lib/tergov/loader";
import { getMessages } from "@/locales";
import { getRequestMessages, getLocale } from "@/locales/server";

export function generateStaticParams() {
  return getAllShifts().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const messages = getMessages();
  const shift = getShiftBySlug(slug);
  if (!shift) {
    return createPageMetadata(messages.tergov.title, messages.meta.pages.tergov);
  }
  return createPageMetadata(
    shift.title,
    `${shift.organisation} — ${messages.meta.pages.tergovShiftSuffix}`,
  );
}

async function TergovShiftView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const locale = await getLocale();
  const { slug } = await params;
  const shift = getShiftBySlug(slug, locale);
  if (!shift) notFound();

  const messages = await getRequestMessages();
  const lessonTitles = Object.fromEntries(
    getAllLessons(locale).map((lesson) => [lesson.id, lesson.title]),
  );

  return (
    <SocShiftRunner
      shift={shift}
      lessonTitles={lessonTitles}
      labels={messages.tergov}
    />
  );
}

export default async function TergovShiftPage({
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
      <TergovShiftView params={params} />
    </Suspense>
  );
}
