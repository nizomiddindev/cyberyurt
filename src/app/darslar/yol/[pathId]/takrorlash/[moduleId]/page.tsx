import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  Caption,
  LinkButton,
  PageContainer,
  PageTitle,
  ReadingColumn,
  Stack,
} from "@/components/ui";
import { RecapQuiz } from "@/components/lessons/RecapQuiz";
import { getLessonHierarchy } from "@/lib/lessons/loader";
import { buildModuleRecapQuestions } from "@/lib/lessons/recap";
import { createPageMetadata } from "@/lib/metadata";
import { getMessages } from "@/locales";
import { DEFAULT_LOCALE, type Locale } from "@/locales";
import { getLocale, getRequestMessages } from "@/locales/server";

export function generateStaticParams() {
  return getLessonHierarchy().flatMap((pathGroup) =>
    pathGroup.modules.map((mod) => ({
      pathId: pathGroup.id,
      moduleId: mod.id,
    })),
  );
}

function findModule(pathId: string, moduleId: string, locale: Locale = DEFAULT_LOCALE) {
  const pathGroup = getLessonHierarchy(locale).find((p) => p.id === pathId);
  if (!pathGroup) return null;
  const mod = pathGroup.modules.find((m) => m.id === moduleId);
  if (!mod) return null;
  return { pathGroup, mod };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pathId: string; moduleId: string }>;
}): Promise<Metadata> {
  const { pathId, moduleId } = await params;
  const found = findModule(pathId, moduleId);
  const t = getMessages().lessons;
  if (!found) {
    return createPageMetadata(t.recapTitle, t.recapIntro);
  }
  return createPageMetadata(
    `${found.mod.title} — ${t.recapTitle}`,
    t.recapIntro,
  );
}

export default async function ModuleRecapPage({
  params,
}: {
  params: Promise<{ pathId: string; moduleId: string }>;
}) {
  const { pathId, moduleId } = await params;
  const found = findModule(pathId, moduleId, await getLocale());
  if (!found) notFound();

  const t = (await getRequestMessages()).lessons;
  const questions = buildModuleRecapQuestions(found.mod.lessons, 6, 1);
  const pathHref = `/darslar/yol/${found.pathGroup.id}`;

  return (
    <PageContainer>
      <ReadingColumn>
        <Stack gap="lg">
          <Stack gap="sm">
            <div>
              <LinkButton href={pathHref} variant="ghost">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>{found.pathGroup.title}</span>
              </LinkButton>
            </div>
            <PageTitle>
              {found.mod.title}: {t.recapTitle}
            </PageTitle>
            <Caption>{t.recapIntro}</Caption>
          </Stack>
          <RecapQuiz questions={questions} pathHref={pathHref} />
        </Stack>
      </ReadingColumn>
    </PageContainer>
  );
}
