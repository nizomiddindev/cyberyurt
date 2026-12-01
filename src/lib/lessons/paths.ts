import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { cachedContent } from "@/lib/content-cache";
import { getAllServerChallenges } from "@/lib/ctf/loader";
import { getAllLessons, getLessonHierarchy } from "@/lib/lessons/loader";
import type { Lesson } from "@/lib/lessons/types";

export interface PathModuleMeta {
  id: string;
  summary: string;
}

export interface PathMeta {
  id: string;
  outcome: string;
  modules: PathModuleMeta[];
}

export interface LessonMeta {
  summary: string;
  minutes: number;
  challenges: string[];
}

export interface PathsConfig {
  paths: PathMeta[];
  lessons: Record<string, LessonMeta>;
}

const PATHS_YAML_FILE = path.join(process.cwd(), "content", "paths.yaml");

/** Estimated reading/practice time: 3 minutes per task, rounded to nearest 5. */
export function estimateLessonMinutes(taskCount: number): number {
  const raw = Math.max(1, taskCount) * 3;
  return Math.max(5, Math.round(raw / 5) * 5);
}

export const loadPathsConfig = cachedContent((): PathsConfig => {
  const raw = fs.readFileSync(PATHS_YAML_FILE, "utf-8");
  const parsed = YAML.parse(raw) as Partial<PathsConfig> | null;
  if (!parsed || !Array.isArray(parsed.paths) || !parsed.lessons) {
    throw new Error("content/paths.yaml is missing top-level paths or lessons");
  }
  return {
    paths: parsed.paths.map((p) => ({
      id: String(p.id ?? ""),
      outcome: String(p.outcome ?? ""),
      modules: Array.isArray(p.modules)
        ? p.modules.map((m) => ({
            id: String(m.id ?? ""),
            summary: String(m.summary ?? ""),
          }))
        : [],
    })),
    lessons: Object.fromEntries(
      Object.entries(parsed.lessons).map(([id, meta]) => [
        id,
        {
          summary: String(meta?.summary ?? ""),
          minutes: Number(meta?.minutes ?? 0),
          challenges: Array.isArray(meta?.challenges)
            ? meta.challenges.map((slug) => String(slug))
            : [],
        },
      ]),
    ),
  };
});

export function getPathMeta(pathId: string): PathMeta | null {
  return loadPathsConfig().paths.find((p) => p.id === pathId) ?? null;
}

export function getModuleMeta(
  pathId: string,
  moduleId: string,
): PathModuleMeta | null {
  const pathMeta = getPathMeta(pathId);
  return pathMeta?.modules.find((m) => m.id === moduleId) ?? null;
}

export function getLessonMeta(lessonId: string): LessonMeta | null {
  return loadPathsConfig().lessons[lessonId] ?? null;
}

/** First lesson in curriculum order that lists `challengeSlug` in paths.yaml. */
export function getHelpingLessonForChallenge(
  challengeSlug: string,
): Lesson | null {
  const config = loadPathsConfig();
  for (const lesson of getAllLessons()) {
    const meta = config.lessons[lesson.id];
    if (meta?.challenges.includes(challengeSlug)) {
      return lesson;
    }
  }
  return null;
}

/** Unique related challenge slugs for a set of lesson IDs, preserving curriculum order. */
export function getRelatedChallengesForLessons(
  lessonIds: readonly string[],
): string[] {
  const config = loadPathsConfig();
  const seen = new Set<string>();
  const result: string[] = [];
  for (const id of lessonIds) {
    const meta = config.lessons[id];
    if (!meta) continue;
    for (const slug of meta.challenges) {
      if (!seen.has(slug)) {
        seen.add(slug);
        result.push(slug);
      }
    }
  }
  return result;
}

/** Validates content/paths.yaml against real lessons and real live challenges. */
export function validatePathsConfig(): string[] {
  const errors: string[] = [];
  let config: PathsConfig;
  try {
    config = loadPathsConfig();
  } catch (err) {
    return [err instanceof Error ? err.message : "Failed to parse paths.yaml"];
  }

  const hierarchy = getLessonHierarchy();
  const lessons = getAllLessons();
  const challengeSlugs = new Set(getAllServerChallenges().map((c) => c.slug));
  const pathMap = new Map(config.paths.map((p) => [p.id, p]));
  const lessonIds = new Set(lessons.map((l) => l.id));

  for (const pathGroup of hierarchy) {
    const meta = pathMap.get(pathGroup.id);
    if (!meta) {
      errors.push(`Missing path "${pathGroup.id}" in content/paths.yaml`);
      continue;
    }
    if (!meta.outcome.trim()) {
      errors.push(`Path "${pathGroup.id}" has empty outcome`);
    }
    const modMap = new Map(meta.modules.map((m) => [m.id, m]));
    for (const mod of pathGroup.modules) {
      const modMeta = modMap.get(mod.id);
      if (!modMeta) {
        errors.push(
          `Missing module "${pathGroup.id}/${mod.id}" in content/paths.yaml`,
        );
      } else if (!modMeta.summary.trim()) {
        errors.push(`Module "${pathGroup.id}/${mod.id}" has empty summary`);
      }
    }
  }

  for (const lesson of lessons) {
    const meta = config.lessons[lesson.id];
    if (!meta) {
      errors.push(`Missing lesson "${lesson.id}" in content/paths.yaml`);
      continue;
    }
    if (!meta.summary.trim()) {
      errors.push(`Lesson "${lesson.id}" has empty summary`);
    }
    const expectedMinutes = estimateLessonMinutes(lesson.tasks.length);
    if (meta.minutes !== expectedMinutes) {
      errors.push(
        `Lesson "${lesson.id}" minutes=${meta.minutes} does not match expected ${expectedMinutes} (3 per task rounded to 5)`,
      );
    }
    if (meta.challenges.length > 3) {
      errors.push(
        `Lesson "${lesson.id}" has ${meta.challenges.length} challenges (max 3)`,
      );
    }
    const unique = new Set(meta.challenges);
    if (unique.size !== meta.challenges.length) {
      errors.push(`Lesson "${lesson.id}" has duplicate challenge slugs`);
    }
    for (const slug of meta.challenges) {
      if (!challengeSlugs.has(slug)) {
        errors.push(
          `Lesson "${lesson.id}" references unknown challenge "${slug}"`,
        );
      }
    }
  }

  for (const id of Object.keys(config.lessons)) {
    if (!lessonIds.has(id)) {
      errors.push(`Unknown lesson "${id}" in content/paths.yaml`);
    }
  }

  return errors;
}
