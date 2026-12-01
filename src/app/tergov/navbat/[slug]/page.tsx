import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SocShiftRunner } from "@/components/tergov/SocShiftRunner";
import { getAllLessons } from "@/lib/lessons/loader";
import { createPageMetadata } from "@/lib/metadata";
import { getAllShifts, getShiftBySlug } from "@/lib/tergov/loader";
import { getMessages } from "@/locales";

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

export default async function TergovShiftPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const shift = getShiftBySlug(slug);
  if (!shift) notFound();

  const messages = getMessages();
  const lessonTitles = Object.fromEntries(
    getAllLessons().map((lesson) => [lesson.id, lesson.title]),
  );

  return (
    <SocShiftRunner
      shift={shift}
      lessonTitles={lessonTitles}
      labels={messages.tergov}
    />
  );
}
