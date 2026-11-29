export type ExperienceLevel = "none" | "some" | "yes";

export type StartGoal = "basics" | "safety" | "crypto" | "defense" | "forensics";

export type StartQuestionId = "files" | "terminal" | "internet" | "safety" | "goal";

export type StartReasonKey =
  | "startZero"
  | "personalSafety"
  | "internetBasics"
  | "terminalFirst"
  | "phishingSafety"
  | "cryptoStart"
  | "forensicsStart"
  | "defenseStart"
  | "readyForSecurity";

export interface StartAnswers {
  files: ExperienceLevel;
  terminal: ExperienceLevel;
  internet: ExperienceLevel;
  safety: ExperienceLevel;
  goal: StartGoal;
}

export interface StartRecommendation {
  pathId: string;
  lessonId: string;
  reasonKey: StartReasonKey;
}

export const START_QUESTION_ORDER: readonly StartQuestionId[] = [
  "files",
  "terminal",
  "internet",
  "safety",
  "goal",
] as const;

export const LEVEL_OPTIONS: readonly ExperienceLevel[] = [
  "none",
  "some",
  "yes",
] as const;

export const GOAL_OPTIONS: readonly StartGoal[] = [
  "basics",
  "safety",
  "crypto",
  "defense",
  "forensics",
] as const;

/**
 * Pure recommendation logic for /boshlash.
 * Picks a real learning path and starting lesson from 5 short answers.
 */
export function recommendStart(answers: StartAnswers): StartRecommendation {
  if (
    answers.files === "none" ||
    (answers.files === "some" && answers.goal === "basics")
  ) {
    return {
      pathId: "0-daraja",
      lessonId: "fayl-nima",
      reasonKey: "startZero",
    };
  }

  if (answers.terminal !== "yes") {
    if (answers.goal === "safety" && answers.safety !== "yes") {
      return {
        pathId: "0-daraja",
        lessonId: "kuchli-parol",
        reasonKey: "personalSafety",
      };
    }
    if (answers.internet === "none") {
      return {
        pathId: "0-daraja",
        lessonId: "internet-qanday-ishlaydi",
        reasonKey: "internetBasics",
      };
    }
    return {
      pathId: "0-daraja",
      lessonId: "terminal-bilan-tanishuv",
      reasonKey: "terminalFirst",
    };
  }

  if (answers.internet === "none") {
    return {
      pathId: "0-daraja",
      lessonId: "internet-qanday-ishlaydi",
      reasonKey: "internetBasics",
    };
  }

  if (answers.goal === "safety" && answers.safety !== "yes") {
    return {
      pathId: "0-daraja",
      lessonId: "fishingni-tanish",
      reasonKey: "phishingSafety",
    };
  }

  if (answers.goal === "crypto") {
    return {
      pathId: "kiberxavfsizlik-asoslari",
      lessonId: "kodlash-va-shifrlash",
      reasonKey: "cryptoStart",
    };
  }

  if (answers.goal === "forensics") {
    return {
      pathId: "kiberxavfsizlik-asoslari",
      lessonId: "fayl-turi",
      reasonKey: "forensicsStart",
    };
  }

  if (answers.goal === "defense") {
    return {
      pathId: "kiberxavfsizlik-asoslari",
      lessonId: "soc-nima",
      reasonKey: "defenseStart",
    };
  }

  return {
    pathId: "kiberxavfsizlik-asoslari",
    lessonId: "soc-nima",
    reasonKey: "readyForSecurity",
  };
}
