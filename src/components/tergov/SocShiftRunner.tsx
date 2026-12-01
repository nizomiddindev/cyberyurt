"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  ShiftOpeningScreen,
  ShiftReportView,
  SocAlertPane,
  SocDecisionPane,
  SocMobileTabs,
  SocQueuePane,
  SocStatusStrip,
  type SocConsoleLabels,
} from "@/components/ui/tergov/SocConsoleUI";
import {
  computeInitialVisibleCount,
  computeNextArrival,
  computeShiftReport,
  evaluateAlertDecision,
  filterLogLines,
  formatShiftClock,
} from "@/lib/tergov/logic";
import type {
  AlertEvaluation,
  AlertVerdict,
  AttackTypeId,
  NavbatShift,
  ResponseActionId,
  ShiftDecisionInput,
} from "@/lib/tergov/types";

interface AlertDraft {
  verdict: AlertVerdict | null;
  attackType: AttackTypeId | "";
  action: ResponseActionId | "";
}

const EMPTY_DRAFT: AlertDraft = {
  verdict: null,
  attackType: "",
  action: "",
};

export function SocShiftRunner({
  shift,
  lessonTitles,
  labels,
}: {
  shift: NavbatShift;
  lessonTitles: Record<string, string>;
  labels: SocConsoleLabels;
}) {
  const [phase, setPhase] = useState<"opening" | "active" | "report">("opening");
  const [arrivedCount, setArrivedCount] = useState<number>(() =>
    computeInitialVisibleCount(shift.alerts.length),
  );
  const [paused, setPaused] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [secondsSinceArrival, setSecondsSinceArrival] = useState(0);
  const [announcement, setAnnouncement] = useState("");

  const [selectedId, setSelectedId] = useState<string | null>(
    shift.alerts[0]?.id ?? null,
  );
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [mobileTab, setMobileTab] = useState<"queue" | "alert" | "decision">("queue");

  const [searchByAlert, setSearchByAlert] = useState<Record<string, string>>({});
  const [pinnedByAlert, setPinnedByAlert] = useState<Record<string, number[]>>({});
  const [draftsByAlert, setDraftsByAlert] = useState<Record<string, AlertDraft>>({});
  const [openedAtByAlert, setOpenedAtByAlert] = useState<Record<string, number>>({});
  const [decisions, setDecisions] = useState<Record<string, ShiftDecisionInput>>({});
  const [evaluations, setEvaluations] = useState<Record<string, AlertEvaluation>>({});

  const arrivedAlerts = useMemo(
    () => shift.alerts.slice(0, arrivedCount),
    [shift.alerts, arrivedCount],
  );

  const handledCount = Object.keys(evaluations).length;
  const openAlerts = useMemo(
    () => arrivedAlerts.filter((a) => !evaluations[a.id]),
    [arrivedAlerts, evaluations],
  );
  const openCount = openAlerts.length;
  const allHandled = handledCount >= shift.alerts.length;

  // Keep refs for interval closure to avoid resetting timer on every click
  const stateRef = useRef({
    arrivedCount,
    openCount,
    secondsSinceArrival,
    paused,
  });
  useEffect(() => {
    stateRef.current = {
      arrivedCount,
      openCount,
      secondsSinceArrival,
      paused,
    };
  }, [arrivedCount, openCount, secondsSinceArrival, paused]);

  // 1-second SOC shift clock + alert arrival scheduler
  useEffect(() => {
    if (phase !== "active" || allHandled) return;

    const timer = window.setInterval(() => {
      const current = stateRef.current;
      if (current.paused) return;

      setElapsedSeconds((prev) => prev + 1);

      const step = computeNextArrival({
        totalAlerts: shift.alerts.length,
        arrivedCount: current.arrivedCount,
        openCount: current.openCount,
        secondsSinceLastArrival: current.secondsSinceArrival,
        paused: current.paused,
      });

      setSecondsSinceArrival(step.nextSecondsSinceLastArrival);
      if (step.arrivedNow) {
        setArrivedCount(step.nextArrivedCount);
        const newest = shift.alerts[step.nextArrivedCount - 1];
        if (newest) {
          setAnnouncement(`${labels.shift.incomingNotice} ${newest.title}`);
        }
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase, allHandled, shift.alerts, labels.shift.incomingNotice]);

  const selectAlert = useCallback(
    (id: string, switchToAlertTab = false) => {
      setSelectedId(id);
      const idx = arrivedAlerts.findIndex((a) => a.id === id);
      if (idx >= 0) setHighlightedIndex(idx);
      setOpenedAtByAlert((prev) =>
        prev[id] === undefined ? { ...prev, [id]: elapsedSeconds } : prev,
      );
      if (switchToAlertTab) {
        setMobileTab("alert");
      }
    },
    [arrivedAlerts, elapsedSeconds],
  );

  // Global J / K / Arrow keyboard navigation when not typing in an input or select
  useEffect(() => {
    if (phase !== "active") return;
    function onWindowKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (arrivedAlerts.length === 0) return;

      if (e.key === "j" || e.key === "J") {
        e.preventDefault();
        const nextIdx = Math.min(arrivedAlerts.length - 1, highlightedIndex + 1);
        setHighlightedIndex(nextIdx);
        selectAlert(arrivedAlerts[nextIdx].id);
      } else if (e.key === "k" || e.key === "K") {
        e.preventDefault();
        const prevIdx = Math.max(0, highlightedIndex - 1);
        setHighlightedIndex(prevIdx);
        selectAlert(arrivedAlerts[prevIdx].id);
      }
    }
    window.addEventListener("keydown", onWindowKeyDown);
    return () => window.removeEventListener("keydown", onWindowKeyDown);
  }, [phase, arrivedAlerts, highlightedIndex, selectAlert]);

  function handleQueueKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (arrivedAlerts.length === 0) return;
    if (e.key === "ArrowDown" || e.key === "j" || e.key === "J") {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.min(arrivedAlerts.length - 1, prev + 1));
    } else if (e.key === "ArrowUp" || e.key === "k" || e.key === "K") {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.max(0, prev - 1));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const target = arrivedAlerts[highlightedIndex];
      if (target) selectAlert(target.id, true);
    }
  }

  function startShift() {
    const initial = computeInitialVisibleCount(shift.alerts.length);
    setArrivedCount(initial);
    setPaused(false);
    setElapsedSeconds(0);
    setSecondsSinceArrival(0);
    setAnnouncement("");
    setSelectedId(shift.alerts[0]?.id ?? null);
    setHighlightedIndex(0);
    setMobileTab("queue");
    setSearchByAlert({});
    setPinnedByAlert({});
    setDraftsByAlert({});
    setOpenedAtByAlert(shift.alerts[0] ? { [shift.alerts[0].id]: 0 } : {});
    setDecisions({});
    setEvaluations({});
    setPhase("active");
  }

  const activeAlert =
    arrivedAlerts.find((a) => a.id === selectedId) ?? arrivedAlerts[0] ?? null;

  const activeSearch = activeAlert ? (searchByAlert[activeAlert.id] ?? "") : "";
  const activeFilter = useMemo(() => {
    if (!activeAlert) return { matchingLineNumbers: [], totalMatches: 0 };
    return filterLogLines(activeAlert.logs, activeSearch);
  }, [activeAlert, activeSearch]);

  const activePins = activeAlert ? (pinnedByAlert[activeAlert.id] ?? []) : [];
  const activeDraft = activeAlert
    ? (draftsByAlert[activeAlert.id] ?? EMPTY_DRAFT)
    : EMPTY_DRAFT;
  const activeEvaluation = activeAlert ? evaluations[activeAlert.id] : undefined;

  function updateDraft(patch: Partial<AlertDraft>) {
    if (!activeAlert || activeEvaluation) return;
    setDraftsByAlert((prev) => ({
      ...prev,
      [activeAlert.id]: {
        ...(prev[activeAlert.id] ?? EMPTY_DRAFT),
        ...patch,
      },
    }));
  }

  function togglePin(lineNumber: number) {
    if (!activeAlert) return;
    setPinnedByAlert((prev) => {
      const list = prev[activeAlert.id] ?? [];
      const next = list.includes(lineNumber)
        ? list.filter((n) => n !== lineNumber)
        : [...list, lineNumber].sort((a, b) => a - b);
      return { ...prev, [activeAlert.id]: next };
    });
  }

  function submitDecision() {
    if (!activeAlert || activeEvaluation || !activeDraft.verdict) return;
    const openedAt = openedAtByAlert[activeAlert.id] ?? 0;
    const decisionSeconds = Math.max(1, elapsedSeconds - openedAt);
    const input: ShiftDecisionInput = {
      alertId: activeAlert.id,
      verdict: activeDraft.verdict,
      attackType:
        activeDraft.verdict === "hujum" && activeDraft.attackType
          ? activeDraft.attackType
          : undefined,
      action:
        activeDraft.verdict === "hujum" && activeDraft.action
          ? activeDraft.action
          : undefined,
      pinnedLines: activePins,
      decisionSeconds,
    };

    const evalResult = evaluateAlertDecision(activeAlert, input);
    const nextEvals = { ...evaluations, [activeAlert.id]: evalResult };
    setDecisions((prev) => ({ ...prev, [activeAlert.id]: input }));
    setEvaluations(nextEvals);

    // If open queue just became empty and more alerts remain, release next alert immediately
    const remainingOpen = arrivedAlerts.filter((a) => !nextEvals[a.id]).length;
    if (remainingOpen === 0 && arrivedCount < shift.alerts.length) {
      const nextCount = arrivedCount + 1;
      setArrivedCount(nextCount);
      setSecondsSinceArrival(0);
      const newest = shift.alerts[nextCount - 1];
      if (newest) {
        setAnnouncement(`${labels.shift.incomingNotice} ${newest.title}`);
      }
    }
  }

  function goToNextOpenAlert() {
    const nextOpen = arrivedAlerts.find((a) => !evaluations[a.id]);
    if (nextOpen) {
      selectAlert(nextOpen.id, true);
    } else if (arrivedCount < shift.alerts.length) {
      const nextCount = arrivedCount + 1;
      setArrivedCount(nextCount);
      setSecondsSinceArrival(0);
      const newest = shift.alerts[nextCount - 1];
      if (newest) {
        setSelectedId(newest.id);
        setHighlightedIndex(nextCount - 1);
        setOpenedAtByAlert((prev) => ({ ...prev, [newest.id]: elapsedSeconds }));
        setMobileTab("alert");
      }
    }
  }

  const accuracyPercent = useMemo(() => {
    if (handledCount === 0) return null;
    const correct = Object.values(evaluations).filter((e) => e.overallCorrect).length;
    return Math.round((correct / handledCount) * 100);
  }, [evaluations, handledCount]);

  const handledNodeIds = useMemo(
    () =>
      shift.alerts
        .filter((a) => Boolean(evaluations[a.id]))
        .map((a) => a.assetNodeId),
    [shift.alerts, evaluations],
  );

  const report = useMemo(
    () => computeShiftReport(shift, decisions, evaluations),
    [shift, decisions, evaluations],
  );

  if (phase === "opening") {
    return (
      <ShiftOpeningScreen shift={shift} labels={labels} onStart={startShift} />
    );
  }

  if (phase === "report") {
    return (
      <ShiftReportView
        shift={shift}
        report={report}
        lessonTitles={lessonTitles}
        onRetry={startShift}
        labels={labels}
      />
    );
  }

  const hasNextAvailable =
    openCount > 0 || arrivedCount < shift.alerts.length;

  const handleSelectMobileTab = useCallback((tab: "queue" | "alert" | "decision") => {
    setMobileTab(tab);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0 });
    }
  }, []);

  const stickyMobileAction = (
    <div className="flex items-center justify-between gap-2">
      <div className="min-w-0 flex-1 truncate text-xs text-ink-muted">
        {activeAlert ? activeAlert.title : labels.shift.queueEmptyOpen}
      </div>
      {allHandled ? (
        <Button variant="primary" size="sm" onClick={() => setPhase("report")}>
          <span>{labels.shift.finishShift}</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Button>
      ) : activeEvaluation && hasNextAvailable ? (
        <Button variant="info" size="sm" onClick={goToNextOpenAlert}>
          <span>{labels.shift.nextAlert}</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Button>
      ) : mobileTab !== "decision" ? (
        <Button
          variant="primary"
          size="sm"
          onClick={() => handleSelectMobileTab("decision")}
        >
          <span>{labels.shift.tabDecision}</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Button>
      ) : (
        <Button
          variant="secondary"
          size="sm"
          onClick={() => handleSelectMobileTab("alert")}
        >
          {labels.shift.tabAlert}
        </Button>
      )}
    </div>
  );

  return (
    <main className="flex w-full flex-1 flex-col bg-page pb-40 lg:h-[calc(100dvh-68px)] lg:max-h-[calc(100dvh-68px)] lg:overflow-hidden lg:pb-0">
      <SocStatusStrip
        shiftTitle={shift.title}
        organisation={shift.organisation}
        clockText={formatShiftClock(elapsedSeconds)}
        openCount={openCount}
        handledCount={handledCount}
        totalCount={shift.alerts.length}
        accuracyPercent={accuracyPercent}
        paused={paused}
        onTogglePause={() => setPaused((p) => !p)}
        labels={labels}
      />

      <SocMobileTabs
        activeTab={mobileTab}
        openCount={openCount}
        onSelectTab={handleSelectMobileTab}
        stickyAction={stickyMobileAction}
        labels={labels}
      />

      {/* Desktop 3-pane console; phone renders active tab pane */}
      <div className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-[290px_minmax(0,1fr)_330px] xl:grid-cols-[310px_minmax(0,1fr)_360px]">
        <div
          className={
            mobileTab === "queue"
              ? "flex min-h-0 flex-1 flex-col lg:flex"
              : "hidden min-h-0 lg:flex lg:flex-col"
          }
        >
          <SocQueuePane
            alerts={arrivedAlerts}
            selectedId={activeAlert?.id ?? null}
            highlightedIndex={highlightedIndex}
            evaluations={evaluations}
            remainingToArrive={shift.alerts.length - arrivedCount}
            announcement={announcement}
            onSelect={(id) => selectAlert(id, true)}
            onKeyDown={handleQueueKeyDown}
            labels={labels}
          />
        </div>

        <div
          className={
            mobileTab === "alert"
              ? "flex min-h-0 flex-1 flex-col lg:flex"
              : "hidden min-h-0 lg:flex lg:flex-col"
          }
        >
          <SocAlertPane
            shift={shift}
            alert={activeAlert}
            searchQuery={activeSearch}
            matchingLineNumbers={activeFilter.matchingLineNumbers}
            totalMatches={activeFilter.totalMatches}
            pinnedLines={activePins}
            evaluation={activeEvaluation}
            handledNodeIds={handledNodeIds}
            onSearchChange={(val) => {
              if (!activeAlert) return;
              setSearchByAlert((prev) => ({ ...prev, [activeAlert.id]: val }));
            }}
            onTogglePin={togglePin}
            labels={labels}
          />
        </div>

        <div
          className={
            mobileTab === "decision"
              ? "flex min-h-0 flex-1 flex-col lg:flex"
              : "hidden min-h-0 lg:flex lg:flex-col"
          }
        >
          <SocDecisionPane
            alert={activeAlert}
            verdict={activeDraft.verdict}
            attackType={activeDraft.attackType}
            action={activeDraft.action}
            pinnedLines={activePins}
            evaluation={activeEvaluation}
            canFinishShift={allHandled}
            hasNextOpen={hasNextAvailable}
            onChangeVerdict={(v) =>
              updateDraft({
                verdict: v,
                ...(v === "yolgon" ? { attackType: "", action: "" } : {}),
              })
            }
            onChangeAttackType={(t) => updateDraft({ attackType: t })}
            onChangeAction={(a) => updateDraft({ action: a })}
            onSubmit={submitDecision}
            onNextAlert={goToNextOpenAlert}
            onFinishShift={() => setPhase("report")}
            labels={labels}
          />
        </div>
      </div>
    </main>
  );
}
