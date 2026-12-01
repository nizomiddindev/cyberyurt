import { describe, expect, it } from "vitest";
import {
  ALERT_ARRIVAL_INTERVAL_SECONDS,
  checkCaseAnswer,
  checkTimelineOrder,
  computeInitialVisibleCount,
  computeNextArrival,
  computeShiftReport,
  evaluateAlertDecision,
  filterLogLines,
  formatShiftClock,
  getInitialTimelineOrder,
  getShiftGradeKey,
  INITIAL_QUEUE_COUNT,
  moveItem,
  normalizeAnswer,
  reorderItem,
} from "./logic";
import { parseNavbatShift, parseTergovCase } from "./loader";
import type { CaseQuestion, NavbatShift, SocAlert, TimelineCard } from "./types";

const sampleAlertAttack: SocAlert = {
  id: "a1",
  title: "Brute force",
  severity: "yuqori",
  time: "08:05",
  source: "Auth",
  asset: "Portal",
  assetNodeId: "n1",
  description: "Test alert",
  logs: ["line 1", "line 2 FAIL", "line 3 SUCCESS", "line 4"],
  contextTabs: [
    { id: "t1", title: "Tab 1", items: [{ label: "A", value: "B" }] },
    { id: "t2", title: "Tab 2", items: [{ label: "C", value: "D" }] },
  ],
  verdict: "hujum",
  attackType: "brute_force",
  bestAction: "reset_password",
  acceptedActions: ["reset_password", "block_ip"],
  clueLines: [2, 3],
  explanation: "Explanation",
  timelineNote: "Note",
  lessonId: "kuchli-parol",
};

const sampleAlertFalsePositive: SocAlert = {
  ...sampleAlertAttack,
  id: "a2",
  time: "08:10",
  verdict: "yolgon",
  attackType: undefined,
  bestAction: undefined,
  acceptedActions: [],
  clueLines: [1],
  lessonId: "soc-nima",
};

const sampleShift: NavbatShift = {
  slug: "test-shift",
  title: "Test Shift",
  organisation: "Test Org",
  roleTitle: "SOC Analyst",
  difficulty: "easy",
  estimatedMinutes: 10,
  summary: "Summary",
  briefing: "Briefing",
  skills: ["Loglar"],
  shiftStart: "08:00",
  network: {
    nodes: [
      { id: "n1", label: "FW", ip: "10.0.0.1", kind: "firewall", x: 50, y: 50 },
      { id: "n2", label: "Web", ip: "10.0.0.2", kind: "server", x: 150, y: 50 },
      { id: "n3", label: "DB", ip: "10.0.0.3", kind: "database", x: 250, y: 50 },
    ],
    links: [
      { from: "n1", to: "n2" },
      { from: "n2", to: "n3" },
    ],
  },
  alerts: [sampleAlertAttack, sampleAlertFalsePositive],
};

describe("Tergov pure logic", () => {
  it("normalizes answers across case, spaces, quotes, and Uzbek apostrophe variants", () => {
    expect(normalizeAnswer("  O‘zbekiston  ")).toBe("o'zbekiston");
    expect(normalizeAnswer("O'zbekiston")).toBe("o'zbekiston");
    expect(normalizeAnswer("oʻzbekiston")).toBe("o'zbekiston");
    expect(normalizeAnswer("«198.51.100.73»")).toBe("198.51.100.73");
    expect(normalizeAnswer("  PC-SAVDO-02\t ")).toBe("pc-savdo-02");
  });

  it("checks case answers and returns targeted nudge or explanation", () => {
    const q: CaseQuestion = {
      id: "q1",
      prompt: "Who?",
      kind: "text",
      answers: ["o.shamsiyev", "O.Shamsiyev"],
      evidenceBacked: true,
      sourceFileId: "f1",
      nudge: "Look at line 9",
      hints: ["Hint 1", "Hint 2"],
      explain: "Correct!",
    };

    expect(checkCaseAnswer(q, "  O.SHAMSIYEV ")).toEqual({
      correct: true,
      message: "Correct!",
    });
    expect(checkCaseAnswer(q, "wrong")).toEqual({
      correct: false,
      message: "Look at line 9",
    });
    expect(checkCaseAnswer(q, "   ")).toEqual({
      correct: false,
      message: "Look at line 9",
    });
  });

  it("shuffles timeline cards deterministically and never starts already solved", () => {
    const cards: TimelineCard[] = [1, 2, 3, 4, 5].map((n) => ({
      id: `c${n}`,
      order: n,
      time: `08:0${n}`,
      title: `Card ${n}`,
      detail: `Detail ${n}`,
    }));
    const initial = getInitialTimelineOrder(cards);
    expect(initial).toHaveLength(5);
    expect(checkTimelineOrder(cards, initial.map((c) => c.id)).isCorrect).toBe(false);

    const moved = moveItem(initial, 1, -1);
    expect(moved[0].id).toBe(initial[1].id);
    expect(moved[1].id).toBe(initial[0].id);

    const reordered = reorderItem(cards, 0, 4);
    expect(reordered[4].id).toBe("c1");

    const solvedCheck = checkTimelineOrder(
      cards,
      cards.map((c) => c.id),
    );
    expect(solvedCheck.isCorrect).toBe(true);
    expect(solvedCheck.correctPositions).toBe(5);
  });

  it("evaluates attack and false-positive alert decisions accurately", () => {
    const exactAttack = evaluateAlertDecision(sampleAlertAttack, {
      alertId: "a1",
      verdict: "hujum",
      attackType: "brute_force",
      action: "reset_password",
      pinnedLines: [2, 3],
      decisionSeconds: 20,
    });
    expect(exactAttack.overallCorrect).toBe(true);
    expect(exactAttack.isBestAction).toBe(true);
    expect(exactAttack.matchedClues).toEqual([2, 3]);
    expect(exactAttack.missedClues).toEqual([]);

    const acceptedAction = evaluateAlertDecision(sampleAlertAttack, {
      alertId: "a1",
      verdict: "hujum",
      attackType: "brute_force",
      action: "block_ip",
      pinnedLines: [2],
      decisionSeconds: 25,
    });
    expect(acceptedAction.overallCorrect).toBe(true);
    expect(acceptedAction.isBestAction).toBe(false);
    expect(acceptedAction.missedClues).toEqual([3]);

    const missedAttack = evaluateAlertDecision(sampleAlertAttack, {
      alertId: "a1",
      verdict: "yolgon",
      pinnedLines: [],
      decisionSeconds: 10,
    });
    expect(missedAttack.overallCorrect).toBe(false);
    expect(missedAttack.verdictCorrect).toBe(false);

    const correctFp = evaluateAlertDecision(sampleAlertFalsePositive, {
      alertId: "a2",
      verdict: "yolgon",
      pinnedLines: [1],
      decisionSeconds: 12,
    });
    expect(correctFp.overallCorrect).toBe(true);
    expect(correctFp.matchedClues).toEqual([1]);
  });

  it("computes shift report metrics, grade, missed attacks, false alarms, and lesson links", () => {
    const d1 = {
      alertId: "a1",
      verdict: "yolgon" as const,
      pinnedLines: [],
      decisionSeconds: 10,
    };
    const d2 = {
      alertId: "a2",
      verdict: "hujum" as const,
      attackType: "malware" as const,
      action: "isolate_host" as const,
      pinnedLines: [1],
      decisionSeconds: 30,
    };
    const e1 = evaluateAlertDecision(sampleAlertAttack, d1);
    const e2 = evaluateAlertDecision(sampleAlertFalsePositive, d2);

    const report = computeShiftReport(
      sampleShift,
      { a1: d1, a2: d2 },
      { a1: e1, a2: e2 },
    );

    expect(report.totalAlerts).toBe(2);
    expect(report.handledAlerts).toBe(2);
    expect(report.accuracyPercent).toBe(0);
    expect(report.missedAttacks).toBe(1);
    expect(report.falseAlarms).toBe(1);
    expect(report.evidenceFound).toBe(1);
    expect(report.totalEvidence).toBe(3);
    expect(report.averageDecisionSeconds).toBe(20);
    expect(report.gradeKey).toBe("retry");
    expect(report.wrongLessonIds).toEqual(["kuchli-parol", "soc-nima"]);
  });

  it("maps accuracy and missed attacks to descriptive grade keys", () => {
    expect(getShiftGradeKey(95, 0)).toBe("excellent");
    expect(getShiftGradeKey(90, 1)).toBe("solid");
    expect(getShiftGradeKey(75, 1)).toBe("solid");
    expect(getShiftGradeKey(60, 2)).toBe("developing");
    expect(getShiftGradeKey(40, 3)).toBe("retry");
  });

  it("schedules alert arrivals: first 3 immediately, then every 12s or immediately when queue empty", () => {
    expect(computeInitialVisibleCount(8)).toBe(INITIAL_QUEUE_COUNT);
    expect(computeInitialVisibleCount(2)).toBe(2);

    // Paused with open alerts: does not advance
    expect(
      computeNextArrival({
        totalAlerts: 8,
        arrivedCount: 3,
        openCount: 2,
        secondsSinceLastArrival: 11,
        paused: true,
      }),
    ).toEqual({
      nextArrivedCount: 3,
      nextSecondsSinceLastArrival: 11,
      arrivedNow: false,
    });

    // Empty open queue: releases immediately even if timer hasn't reached 12s
    expect(
      computeNextArrival({
        totalAlerts: 8,
        arrivedCount: 3,
        openCount: 0,
        secondsSinceLastArrival: 2,
        paused: false,
      }),
    ).toEqual({
      nextArrivedCount: 4,
      nextSecondsSinceLastArrival: 0,
      arrivedNow: true,
    });

    // Normal 12-second tick release
    expect(
      computeNextArrival({
        totalAlerts: 8,
        arrivedCount: 3,
        openCount: 1,
        secondsSinceLastArrival: ALERT_ARRIVAL_INTERVAL_SECONDS - 1,
        paused: false,
      }),
    ).toEqual({
      nextArrivedCount: 4,
      nextSecondsSinceLastArrival: 0,
      arrivedNow: true,
    });
  });

  it("filters log lines and counts matches", () => {
    const lines = [
      "AUTH FAIL user=ali ip=198.51.100.1",
      "AUTH OK user=vali",
      "AUTH FAIL user=ali FAIL again",
    ];
    expect(filterLogLines(lines, "fail")).toEqual({
      matchingLineNumbers: [1, 3],
      totalMatches: 3,
    });
    expect(filterLogLines(lines, "")).toEqual({
      matchingLineNumbers: [1, 2, 3],
      totalMatches: 3,
    });
  });

  it("formats shift clock as MM:SS", () => {
    expect(formatShiftClock(0)).toBe("00:00");
    expect(formatShiftClock(65)).toBe("01:05");
    expect(formatShiftClock(600)).toBe("10:00");
  });

  it("rejects malformed shift and case YAML with clear errors", () => {
    expect(() => parseNavbatShift("not: valid")).toThrow();
    expect(() => parseTergovCase("slug: x")).toThrow();
  });
});
