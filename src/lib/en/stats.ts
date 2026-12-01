import { getAllServerChallenges } from "@/lib/ctf/loader";
import { CTF_CATEGORIES } from "@/lib/ctf/types";
import { BADGE_IDS } from "@/lib/gamification/xp";
import {
  getAllGlossaryEntries,
  getAllLessons,
  getLessonHierarchy,
} from "@/lib/lessons/loader";
import { getQopqonCases } from "@/lib/qopqon/loader";
import { getTergovCounts } from "@/lib/tergov/loader";
import { COMMAND_NAMES } from "@/lib/terminal/commands";
import { getMessages } from "@/locales";

export interface PlatformStats {
  lessons: number;
  paths: number;
  glossaryTerms: number;
  challenges: number;
  challengeCategories: number;
  tergovShifts: number;
  tergovAlerts: number;
  tergovCases: number;
  tergovQuestions: number;
  qopqonMessages: number;
  shellCommands: number;
  browserTools: number;
  badges: number;
}

/** Computes every platform metric directly from repository loaders at render/build time. */
export function getPlatformStats(): PlatformStats {
  const lessons = getAllLessons();
  const paths = getLessonHierarchy();
  const glossary = getAllGlossaryEntries();
  const challenges = getAllServerChallenges();
  const tergov = getTergovCounts();
  const qopqon = getQopqonCases();
  const messages = getMessages();

  return {
    lessons: lessons.length,
    paths: paths.length,
    glossaryTerms: glossary.length,
    challenges: challenges.length,
    challengeCategories: CTF_CATEGORIES.length,
    tergovShifts: tergov.shifts,
    tergovAlerts: tergov.alerts,
    tergovCases: tergov.cases,
    tergovQuestions: tergov.questions,
    qopqonMessages: qopqon.length,
    shellCommands: COMMAND_NAMES.length,
    browserTools: Object.keys(messages.tools.items).length,
    badges: BADGE_IDS.length,
  };
}
