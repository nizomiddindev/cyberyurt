import type {
  AlertEvaluation,
  CaseQuestion,
  NavbatShift,
  ShiftDecisionInput,
  ShiftGradeKey,
  ShiftReport,
  SocAlert,
  TimelineCard,
} from "./types";

/** Initial alerts pushed to the SOC queue at shift start. */
export const INITIAL_QUEUE_COUNT = 3;

/** Seconds between scheduled incoming alerts while the queue is not empty. */
export const ALERT_ARRIVAL_INTERVAL_SECONDS = 12;

/**
 * Normalizes a student answer for forgiving yet exact comparison:
 * - lowercases
 * - unifies Uzbek apostrophes (‘ ’ ` ʻ ʼ ') to straight '
 * - normalizes whitespace and trims surrounding quotes/punctuation
 */
export function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\u2018\u2019\u02bb\u02bc`´']/g, "'")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/^["'«»]+|["'«»]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Checks a student's answer for a case question. */
export function checkCaseAnswer(
  question: CaseQuestion,
  rawInput: string,
): { correct: boolean; message: string } {
  const normalized = normalizeAnswer(rawInput);
  if (!normalized) {
    return { correct: false, message: question.nudge };
  }
  const matched = question.answers.some(
    (expected) => normalizeAnswer(expected) === normalized,
  );
  return {
    correct: matched,
    message: matched ? question.explain : question.nudge,
  };
}

/**
 * Deterministically shuffles timeline cards so the starting board is never
 * already in solved order, while staying repeatable across renders.
 */
export function getInitialTimelineOrder(cards: readonly TimelineCard[]): TimelineCard[] {
  if (cards.length <= 1) return [...cards];
  const sorted = [...cards].sort((a, b) => a.order - b.order);
  // Deterministic interleaving: odd indices first, then reversed even indices
  const odd = sorted.filter((_, idx) => idx % 2 === 1);
  const even = sorted.filter((_, idx) => idx % 2 === 0).reverse();
  const mixed = [...odd, ...even];
  const alreadySolved = mixed.every((card, idx) => card.order === idx + 1);
  if (alreadySolved && mixed.length >= 2) {
    const [first, second, ...rest] = mixed;
    return [second, first, ...rest];
  }
  return mixed;
}

/** Moves an item in an array up or down by delta (-1 or +1). */
export function moveItem<T>(items: readonly T[], index: number, delta: -1 | 1): T[] {
  const target = index + delta;
  if (index < 0 || index >= items.length || target < 0 || target >= items.length) {
    return [...items];
  }
  const next = [...items];
  const [moved] = next.splice(index, 1);
  next.splice(target, 0, moved);
  return next;
}

/** Moves an item from one index to another (supports drag-and-drop). */
export function reorderItem<T>(items: readonly T[], fromIndex: number, toIndex: number): T[] {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    fromIndex >= items.length ||
    toIndex < 0 ||
    toIndex >= items.length
  ) {
    return [...items];
  }
  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

/** Evaluates a submitted timeline ordering against the expected card order. */
export function checkTimelineOrder(
  cards: readonly TimelineCard[],
  orderedIds: readonly string[],
): {
  isCorrect: boolean;
  correctPositions: number;
  total: number;
  perCardCorrect: Record<string, boolean>;
} {
  const expected = [...cards].sort((a, b) => a.order - b.order);
  const perCardCorrect: Record<string, boolean> = {};
  let correctPositions = 0;

  for (let i = 0; i < expected.length; i += 1) {
    const id = orderedIds[i];
    const ok = id === expected[i].id;
    if (id) {
      perCardCorrect[id] = ok;
    }
    if (ok) correctPositions += 1;
  }

  return {
    isCorrect:
      orderedIds.length === expected.length && correctPositions === expected.length,
    correctPositions,
    total: expected.length,
    perCardCorrect,
  };
}

/** Evaluates a single SOC alert decision. */
export function evaluateAlertDecision(
  alert: SocAlert,
  input: ShiftDecisionInput,
): AlertEvaluation {
  const verdictCorrect = input.verdict === alert.verdict;
  const clueSet = new Set(alert.clueLines);
  const uniquePins = Array.from(new Set(input.pinnedLines)).sort((a, b) => a - b);

  const matchedClues = uniquePins.filter((line) => clueSet.has(line));
  const missedClues = alert.clueLines.filter((line) => !uniquePins.includes(line));
  const extraPins = uniquePins.filter((line) => !clueSet.has(line));

  if (alert.verdict === "yolgon") {
    const score = verdictCorrect ? 2 : 0;
    return {
      alertId: alert.id,
      verdictCorrect,
      attackTypeCorrect: verdictCorrect,
      actionCorrect: verdictCorrect,
      isBestAction: verdictCorrect,
      overallCorrect: verdictCorrect,
      matchedClues,
      missedClues,
      extraPins,
      score,
      maxScore: 2,
    };
  }

  const attackTypeCorrect =
    verdictCorrect && Boolean(input.attackType) && input.attackType === alert.attackType;
  const actionCorrect =
    verdictCorrect &&
    Boolean(input.action) &&
    alert.acceptedActions.includes(input.action!);
  const isBestAction =
    verdictCorrect && Boolean(input.action) && input.action === alert.bestAction;

  // Overall correct requires right verdict, right attack type, and an accepted response action
  const overallCorrect = verdictCorrect && attackTypeCorrect && actionCorrect;
  const score =
    (verdictCorrect ? 1 : 0) + (attackTypeCorrect ? 1 : 0) + (actionCorrect ? 1 : 0);

  return {
    alertId: alert.id,
    verdictCorrect,
    attackTypeCorrect,
    actionCorrect,
    isBestAction,
    overallCorrect,
    matchedClues,
    missedClues,
    extraPins,
    score,
    maxScore: 3,
  };
}

/** Maps accuracy percentage to a descriptive Uzbek grade key (never stars). */
export function getShiftGradeKey(accuracyPercent: number, missedAttacks: number): ShiftGradeKey {
  if (accuracyPercent >= 90 && missedAttacks === 0) return "excellent";
  if (accuracyPercent >= 75 && missedAttacks <= 1) return "solid";
  if (accuracyPercent >= 50) return "developing";
  return "retry";
}

/** Builds the end-of-shift "Navbat hisoboti" report from all decisions. */
export function computeShiftReport(
  shift: NavbatShift,
  decisions: Readonly<Record<string, ShiftDecisionInput>>,
  evaluations: Readonly<Record<string, AlertEvaluation>>,
): ShiftReport {
  const totalAlerts = shift.alerts.length;
  let handledAlerts = 0;
  let correctDecisions = 0;
  let missedAttacks = 0;
  let falseAlarms = 0;
  let evidenceFound = 0;
  let totalEvidence = 0;
  let totalDecisionSeconds = 0;
  const wrongLessons = new Set<string>();

  const timeline = shift.alerts.map((alert) => {
    totalEvidence += alert.clueLines.length;
    const decision = decisions[alert.id];
    const evaluation = evaluations[alert.id];

    if (decision && evaluation) {
      handledAlerts += 1;
      totalDecisionSeconds += Math.max(1, Math.round(decision.decisionSeconds));
      evidenceFound += evaluation.matchedClues.length;

      if (evaluation.overallCorrect) {
        correctDecisions += 1;
      } else {
        wrongLessons.add(alert.lessonId);
      }

      if (alert.verdict === "hujum" && decision.verdict === "yolgon") {
        missedAttacks += 1;
      }
      if (alert.verdict === "yolgon" && decision.verdict === "hujum") {
        falseAlarms += 1;
      }
    } else if (alert.verdict === "hujum") {
      missedAttacks += 1;
      wrongLessons.add(alert.lessonId);
    }

    return {
      alertId: alert.id,
      time: alert.time,
      title: alert.title,
      verdict: alert.verdict,
      severity: alert.severity,
      timelineNote: alert.timelineNote,
      wasCorrect: Boolean(evaluation?.overallCorrect),
    };
  });

  const accuracyPercent =
    totalAlerts > 0 ? Math.round((correctDecisions / totalAlerts) * 100) : 0;
  const averageDecisionSeconds =
    handledAlerts > 0 ? Math.round(totalDecisionSeconds / handledAlerts) : 0;

  return {
    totalAlerts,
    handledAlerts,
    correctDecisions,
    accuracyPercent,
    missedAttacks,
    falseAlarms,
    evidenceFound,
    totalEvidence,
    averageDecisionSeconds,
    gradeKey: getShiftGradeKey(accuracyPercent, missedAttacks),
    wrongLessonIds: Array.from(wrongLessons),
    timeline,
  };
}

/** Computes how many alerts are initially visible when a shift starts. */
export function computeInitialVisibleCount(totalAlerts: number): number {
  return Math.min(totalAlerts, INITIAL_QUEUE_COUNT);
}

/**
 * Pure scheduler step for incoming SOC alerts:
 * - If all alerts have arrived, nothing more arrives.
 * - If open (unhandled) queue is empty, releases the next alert immediately.
 * - Otherwise releases 1 alert whenever elapsedSeconds >= ALERT_ARRIVAL_INTERVAL_SECONDS.
 */
export function computeNextArrival(params: {
  totalAlerts: number;
  arrivedCount: number;
  openCount: number;
  secondsSinceLastArrival: number;
  paused: boolean;
}): { nextArrivedCount: number; nextSecondsSinceLastArrival: number; arrivedNow: boolean } {
  const { totalAlerts, arrivedCount, openCount, secondsSinceLastArrival, paused } = params;
  if (arrivedCount >= totalAlerts) {
    return {
      nextArrivedCount: arrivedCount,
      nextSecondsSinceLastArrival: 0,
      arrivedNow: false,
    };
  }
  if (openCount === 0) {
    return {
      nextArrivedCount: arrivedCount + 1,
      nextSecondsSinceLastArrival: 0,
      arrivedNow: true,
    };
  }
  if (paused) {
    return {
      nextArrivedCount: arrivedCount,
      nextSecondsSinceLastArrival: secondsSinceLastArrival,
      arrivedNow: false,
    };
  }
  const ticked = secondsSinceLastArrival + 1;
  if (ticked >= ALERT_ARRIVAL_INTERVAL_SECONDS) {
    return {
      nextArrivedCount: arrivedCount + 1,
      nextSecondsSinceLastArrival: 0,
      arrivedNow: true,
    };
  }
  return {
    nextArrivedCount: arrivedCount,
    nextSecondsSinceLastArrival: ticked,
    arrivedNow: false,
  };
}

/** Searches log or evidence lines case-insensitively and returns 1-based line numbers + total matches. */
export function filterLogLines(
  lines: readonly string[],
  query: string,
): { matchingLineNumbers: number[]; totalMatches: number } {
  const needle = normalizeAnswer(query);
  if (!needle) {
    return {
      matchingLineNumbers: lines.map((_, idx) => idx + 1),
      totalMatches: lines.length,
    };
  }

  const matchingLineNumbers: number[] = [];
  let totalMatches = 0;

  for (let i = 0; i < lines.length; i += 1) {
    const hay = normalizeAnswer(lines[i]);
    if (!hay.includes(needle)) continue;
    matchingLineNumbers.push(i + 1);
    let pos = 0;
    while (true) {
      const found = hay.indexOf(needle, pos);
      if (found === -1) break;
      totalMatches += 1;
      pos = found + needle.length;
    }
  }

  return { matchingLineNumbers, totalMatches };
}

/** Formats seconds as MM:SS for the SOC shift clock. */
export function formatShiftClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
