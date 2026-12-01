"use client";

import { useMemo, useState } from "react";
import {
  CaseEvidenceViewerPane,
  CaseFilesPane,
  CaseFinalReportView,
  CaseMobileTabs,
  CaseQuestionsPane,
  CaseTimelineBoard,
  CaseTopBar,
  type CaseRoomLabels,
} from "@/components/ui/tergov/CaseRoomUI";
import {
  checkCaseAnswer,
  checkTimelineOrder,
  filterLogLines,
  getInitialTimelineOrder,
  moveItem,
  reorderItem,
} from "@/lib/tergov/logic";
import type { PinnedEvidence, TergovCase, TimelineCard } from "@/lib/tergov/types";

export function CaseInvestigationRunner({
  item,
  lessonTitles,
  nextCase,
  labels,
}: {
  item: TergovCase;
  lessonTitles: Record<string, string>;
  nextCase?: { slug: string; title: string } | null;
  labels: CaseRoomLabels;
}) {
  const [phase, setPhase] = useState<"questions" | "timeline" | "report">("questions");
  const [mobileTab, setMobileTab] = useState<"files" | "viewer" | "questions">("viewer");
  const [activeFileId, setActiveFileId] = useState<string>(item.files[0]?.id ?? "");
  const [searchByFile, setSearchByFile] = useState<Record<string, string>>({});
  const [pinned, setPinned] = useState<PinnedEvidence[]>([]);

  const [solvedAnswers, setSolvedAnswers] = useState<Record<string, string>>({});
  const [draftInput, setDraftInput] = useState("");
  const [nudgeMessage, setNudgeMessage] = useState<string | null>(null);
  const [revealedHints, setRevealedHints] = useState<Record<string, number>>({});

  const [timelineCards, setTimelineCards] = useState<TimelineCard[]>(() =>
    getInitialTimelineOrder(item.timeline),
  );
  const [timelineCheck, setTimelineCheck] = useState<{
    isCorrect: boolean;
    correctPositions: number;
    total: number;
    perCardCorrect: Record<string, boolean>;
  } | null>(null);

  const activeFile =
    item.files.find((f) => f.id === activeFileId) ?? item.files[0];

  const activeSearch = activeFile ? (searchByFile[activeFile.id] ?? "") : "";
  const activeFilter = useMemo(() => {
    if (!activeFile) return { matchingLineNumbers: [], totalMatches: 0 };
    return filterLogLines(activeFile.lines, activeSearch);
  }, [activeFile, activeSearch]);

  const pinnedCountByFile = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const entry of pinned) {
      counts[entry.fileId] = (counts[entry.fileId] ?? 0) + 1;
    }
    return counts;
  }, [pinned]);

  const activeFilePinnedLines = useMemo(
    () =>
      pinned
        .filter((p) => p.fileId === activeFile?.id)
        .map((p) => p.lineNumber),
    [pinned, activeFile],
  );

  const solvedCount = Object.keys(solvedAnswers).length;
  const activeQuestionIndex = useMemo(() => {
    const firstUnsolved = item.questions.findIndex((q) => !solvedAnswers[q.id]);
    return firstUnsolved === -1 ? item.questions.length : firstUnsolved;
  }, [item.questions, solvedAnswers]);

  const allQuestionsSolved = solvedCount >= item.questions.length;
  const timelineSolved = Boolean(timelineCheck?.isCorrect);

  function togglePin(lineNumber: number) {
    if (!activeFile) return;
    setPinned((prev) => {
      const exists = prev.some(
        (p) => p.fileId === activeFile.id && p.lineNumber === lineNumber,
      );
      if (exists) {
        return prev.filter(
          (p) => !(p.fileId === activeFile.id && p.lineNumber === lineNumber),
        );
      }
      return [
        ...prev,
        {
          fileId: activeFile.id,
          fileName: activeFile.name,
          lineNumber,
          text: activeFile.lines[lineNumber - 1] ?? "",
        },
      ];
    });
  }

  function unpin(fileId: string, lineNumber: number) {
    setPinned((prev) =>
      prev.filter((p) => !(p.fileId === fileId && p.lineNumber === lineNumber)),
    );
  }

  function submitActiveAnswer(raw: string) {
    const q = item.questions[activeQuestionIndex];
    if (!q) return;
    const result = checkCaseAnswer(q, raw);
    if (result.correct) {
      setSolvedAnswers((prev) => ({ ...prev, [q.id]: raw.trim() || q.answers[0] }));
      setDraftInput("");
      setNudgeMessage(null);
    } else {
      setNudgeMessage(result.message);
    }
  }

  function revealHint(questionId: string) {
    setRevealedHints((prev) => ({
      ...prev,
      [questionId]: Math.min(2, (prev[questionId] ?? 0) + 1),
    }));
  }

  function handleMoveCard(index: number, delta: -1 | 1) {
    setTimelineCards((prev) => moveItem(prev, index, delta));
    setTimelineCheck(null);
  }

  function handleReorderCard(fromIndex: number, toIndex: number) {
    setTimelineCards((prev) => reorderItem(prev, fromIndex, toIndex));
    setTimelineCheck(null);
  }

  function handleCheckTimeline() {
    const res = checkTimelineOrder(
      item.timeline,
      timelineCards.map((c) => c.id),
    );
    setTimelineCheck(res);
  }

  function resetCase() {
    setPhase("questions");
    setMobileTab("viewer");
    setActiveFileId(item.files[0]?.id ?? "");
    setSearchByFile({});
    setPinned([]);
    setSolvedAnswers({});
    setDraftInput("");
    setNudgeMessage(null);
    setRevealedHints({});
    setTimelineCards(getInitialTimelineOrder(item.timeline));
    setTimelineCheck(null);
  }

  return (
    <main className="flex w-full flex-1 flex-col bg-page pb-20 lg:h-[calc(100dvh-68px)] lg:max-h-[calc(100dvh-68px)] lg:overflow-hidden lg:pb-0">
      <CaseTopBar
        item={item}
        phase={phase}
        solvedQuestions={solvedCount}
        totalQuestions={item.questions.length}
        onSelectPhase={setPhase}
        canOpenTimeline={allQuestionsSolved}
        canOpenReport={timelineSolved}
        labels={labels}
      />

      {phase === "questions" ? (
        <>
          <CaseMobileTabs
            activeTab={mobileTab}
            filesCount={item.files.length}
            solvedCount={solvedCount}
            totalQuestions={item.questions.length}
            onSelectTab={setMobileTab}
            labels={labels}
          />

          <div className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-[240px_minmax(0,1fr)_360px] xl:grid-cols-[260px_minmax(0,1fr)_400px]">
            <div
              className={
                mobileTab === "files"
                  ? "flex min-h-0 flex-1 flex-col lg:flex"
                  : "hidden min-h-0 lg:flex lg:flex-col"
              }
            >
              <CaseFilesPane
                briefing={item.briefing}
                files={item.files}
                activeFileId={activeFile?.id ?? ""}
                pinnedCountByFile={pinnedCountByFile}
                onSelectFile={(id) => {
                  setActiveFileId(id);
                  setMobileTab("viewer");
                }}
                labels={labels}
              />
            </div>

            <div
              className={
                mobileTab === "viewer"
                  ? "flex min-h-0 flex-1 flex-col lg:flex"
                  : "hidden min-h-0 lg:flex lg:flex-col"
              }
            >
              {activeFile ? (
                <CaseEvidenceViewerPane
                  file={activeFile}
                  searchQuery={activeSearch}
                  matchingLineNumbers={activeFilter.matchingLineNumbers}
                  totalMatches={activeFilter.totalMatches}
                  pinnedLineNumbers={activeFilePinnedLines}
                  onSearchChange={(val) =>
                    setSearchByFile((prev) => ({ ...prev, [activeFile.id]: val }))
                  }
                  onTogglePin={togglePin}
                  labels={labels}
                />
              ) : null}
            </div>

            <div
              className={
                mobileTab === "questions"
                  ? "flex min-h-0 flex-1 flex-col lg:flex"
                  : "hidden min-h-0 lg:flex lg:flex-col"
              }
            >
              <CaseQuestionsPane
                questions={item.questions}
                solvedAnswers={solvedAnswers}
                activeIndex={activeQuestionIndex}
                draftInput={draftInput}
                nudgeMessage={nudgeMessage}
                revealedHints={revealedHints}
                pinnedEvidence={pinned}
                onChangeDraft={setDraftInput}
                onSubmitAnswer={submitActiveAnswer}
                onRevealHint={revealHint}
                onUnpin={unpin}
                onGoToTimeline={() => setPhase("timeline")}
                labels={labels}
              />
            </div>
          </div>
        </>
      ) : phase === "timeline" ? (
        <CaseTimelineBoard
          cards={timelineCards}
          checkResult={timelineCheck}
          onMove={handleMoveCard}
          onReorder={handleReorderCard}
          onCheck={handleCheckTimeline}
          onOpenReport={() => setPhase("report")}
          labels={labels}
        />
      ) : (
        <CaseFinalReportView
          item={item}
          lessonTitles={lessonTitles}
          nextCase={nextCase}
          onRetry={resetCase}
          labels={labels}
        />
      )}
    </main>
  );
}
