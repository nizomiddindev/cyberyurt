"use client";

import { useState, type KeyboardEvent } from "react";
import {
  EnMiniSocUI,
  type EnMiniSocLabels,
  type MiniAlertResult,
} from "@/components/ui/en";
import type { EnSocAlert } from "@/lib/en/alerts";
import type { AlertVerdict } from "@/lib/tergov/types";

export function EnMiniSocConsole({
  alerts,
  labels,
}: {
  alerts: readonly EnSocAlert[];
  labels: EnMiniSocLabels;
}) {
  const firstId = alerts[0]?.id ?? "";
  const [selectedId, setSelectedId] = useState<string>(firstId);
  const [contextTabsByAlert, setContextTabsByAlert] = useState<Record<string, string>>({});
  const [pinnedByAlert, setPinnedByAlert] = useState<Record<string, number[]>>({});
  const [resultsByAlert, setResultsByAlert] = useState<Record<string, MiniAlertResult>>({});
  const [showSummary, setShowSummary] = useState<boolean>(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>("");

  const currentAlert = alerts.find((a) => a.id === selectedId) ?? alerts[0];
  const activeContextTabId = currentAlert
    ? (contextTabsByAlert[currentAlert.id] ?? currentAlert.contextTabs[0]?.id ?? "")
    : "";

  function handleSelectAlert(id: string) {
    setSelectedId(id);
    setShowSummary(false);
  }

  function handleQueueKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (alerts.length === 0) return;
    const currentIndex = alerts.findIndex((a) => a.id === selectedId);
    const safeIndex = currentIndex >= 0 ? currentIndex : 0;

    if (event.key === "ArrowDown" || event.key === "j" || event.key === "J") {
      event.preventDefault();
      const next = alerts[(safeIndex + 1) % alerts.length];
      handleSelectAlert(next.id);
    } else if (event.key === "ArrowUp" || event.key === "k" || event.key === "K") {
      event.preventDefault();
      const prev = alerts[(safeIndex - 1 + alerts.length) % alerts.length];
      handleSelectAlert(prev.id);
    }
  }

  function handleSelectContextTab(tabId: string) {
    if (!currentAlert) return;
    setContextTabsByAlert((prev) => ({ ...prev, [currentAlert.id]: tabId }));
  }

  function handleTogglePin(lineNumber: number) {
    if (!currentAlert) return;
    setPinnedByAlert((prev) => {
      const existing = prev[currentAlert.id] ?? [];
      const next = existing.includes(lineNumber)
        ? existing.filter((n) => n !== lineNumber)
        : [...existing, lineNumber].sort((a, b) => a - b);
      return { ...prev, [currentAlert.id]: next };
    });
  }

  function handleChooseVerdict(verdict: AlertVerdict) {
    if (!currentAlert || resultsByAlert[currentAlert.id]) return;

    const pins = pinnedByAlert[currentAlert.id] ?? [];
    const clueSet = new Set(currentAlert.clueLines);
    const matchedClues = pins.filter((ln) => clueSet.has(ln));
    const isCorrect = verdict === currentAlert.verdict;

    setResultsByAlert((prev) => ({
      ...prev,
      [currentAlert.id]: {
        chosenVerdict: verdict,
        isCorrect,
        matchedClues,
      },
    }));

    const outcome = isCorrect ? labels.feedbackCorrect : labels.feedbackIncorrect;
    const expected = labels.verdictLabel[currentAlert.verdict];
    setLiveAnnouncement(
      `${outcome}. ${labels.expectedPrefix} ${expected}. ${currentAlert.explanation}`,
    );
  }

  function handleNextAlert() {
    const nextUnanswered = alerts.find(
      (a) => a.id !== selectedId && !resultsByAlert[a.id],
    );
    if (nextUnanswered) {
      setSelectedId(nextUnanswered.id);
      setShowSummary(false);
      return;
    }
    setShowSummary(true);
  }

  function handleShowSummary() {
    setShowSummary(true);
    const correctCount = alerts.filter((a) => resultsByAlert[a.id]?.isCorrect).length;
    const scoreLine = labels.summaryScore
      .replace("{correct}", String(correctCount))
      .replace("{total}", String(alerts.length));
    setLiveAnnouncement(`${labels.summaryTitle}. ${scoreLine}.`);
  }

  function handleReset() {
    setSelectedId(firstId);
    setContextTabsByAlert({});
    setPinnedByAlert({});
    setResultsByAlert({});
    setShowSummary(false);
    setLiveAnnouncement("");
  }

  return (
    <EnMiniSocUI
      alerts={alerts}
      selectedId={selectedId}
      activeContextTabId={activeContextTabId}
      pinnedByAlert={pinnedByAlert}
      resultsByAlert={resultsByAlert}
      showSummary={showSummary}
      liveAnnouncement={liveAnnouncement}
      labels={labels}
      onSelectAlert={handleSelectAlert}
      onQueueKeyDown={handleQueueKeyDown}
      onSelectContextTab={handleSelectContextTab}
      onTogglePin={handleTogglePin}
      onChooseVerdict={handleChooseVerdict}
      onNextAlert={handleNextAlert}
      onShowSummary={handleShowSummary}
      onReset={handleReset}
    />
  );
}
