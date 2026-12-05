"use client";

import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  Button,
  ChoiceList,
  CompareDiagram,
  DiagramFlow,
  DiagramTree,
  Input,
  LessonAnswerBlock,
  LessonCompletionCard,
  LessonPrereqRow,
  LessonRoomBanner,
  LessonScene,
  LessonSplitLayout,
  LessonTaskAccordion,
  Notice,
  ProseParagraph,
  QuestionBox,
  SimplerToggleRow,
  StepsDiagram,
  type LessonRelatedChallenge,
} from "@/components/ui";
import { TerminalLoader } from "@/components/terminal/TerminalLoader";
import type { TerminalCommandEvent } from "@/components/terminal/Terminal";
import { renderRichTextTokens } from "@/components/lessons/RichText";
import { parseQadamParam } from "@/lib/lessons/steps";
import { resolvePath } from "@/lib/terminal/path";
import type {
  GlossaryEntry,
  Lesson,
  LessonContentBlock,
  LessonTask,
} from "@/lib/lessons/types";
import { formatMessage } from "@/locales";
import { useMessages } from "@/locales/client";

export interface PrerequisiteInfo {
  id: string;
  title: string;
  done: boolean;
}

export interface NextLessonLink {
  id: string;
  title: string;
  href: string;
}

export interface LessonRunnerProps {
  lesson: Lesson;
  summary: string;
  minutes: number;
  levelLabel: string;
  glossary: Record<string, GlossaryEntry>;
  prerequisites: PrerequisiteInfo[];
  initialCompletedTaskIds: string[];
  relatedChallenges: LessonRelatedChallenge[];
  nextLesson: NextLessonLink | null;
  pathHref: string;
  username: string;
  userId: string | null;
  isGuest: boolean;
}


export function LessonRunner({
  lesson,
  summary,
  minutes,
  levelLabel,
  glossary,
  prerequisites,
  initialCompletedTaskIds,
  relatedChallenges,
  nextLesson,
  pathHref,
  username,
  userId,
  isGuest,
}: LessonRunnerProps) {
  const messages = useMessages();
  const t = messages.lessons;
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Total accordion sections: 0 = 1-vazifa (Senariy), 1..N = lesson.tasks[0..N-1].
  const totalAccordions = lesson.tasks.length + 1;
  const totalQadamSteps = lesson.tasks.length + 2; // includes completion card at end

  const [completedTasks, setCompletedTasks] = useState<string[]>(
    initialCompletedTaskIds,
  );
  const [scenarioDone, setScenarioDone] = useState<boolean>(
    () => initialCompletedTaskIds.length > 0,
  );
  const [simplerMode, setSimplerMode] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<
    Record<string, { ok: boolean; message: string }>
  >({});

  const completedSet = useMemo(() => new Set(completedTasks), [completedTasks]);
  const allTasksDone =
    lesson.tasks.length > 0 &&
    lesson.tasks.every((task) => completedSet.has(task.id));

  // Initial open accordion: ?qadam= takes priority, otherwise first unfinished task.
  const initialOpenIndex = useMemo<number | null>(() => {
    const parsed = parseQadamParam(searchParams.get("qadam"), totalQadamSteps);
    if (parsed !== null) {
      return parsed < totalAccordions ? parsed : null;
    }
    const doneSet = new Set(initialCompletedTaskIds);
    if (doneSet.size === 0) return 0;
    const firstTodoIdx = lesson.tasks.findIndex((task) => !doneSet.has(task.id));
    return firstTodoIdx === -1 ? null : firstTodoIdx + 1;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id]);

  const [openIndex, setOpenIndex] = useState<number | null>(initialOpenIndex);

  const hasTerminalTask = useMemo(
    () => lesson.hasTerminal || lesson.tasks.some((task) => Boolean(task.terminalTask)),
    [lesson],
  );
  const [terminalOpen, setTerminalOpen] = useState<boolean>(hasTerminalTask);
  const [terminalMounted, setTerminalMounted] = useState<boolean>(hasTerminalTask);

  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const completionRef = useRef<HTMLElement | null>(null);

  const scrollTargetIntoView = useCallback((el: HTMLElement | null) => {
    if (!el || typeof window === "undefined") return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    });
  }, []);

  const syncUrlQadam = useCallback(
    (index: number | null) => {
      if (typeof window === "undefined" || index === null) return;
      window.history.replaceState(null, "", `${pathname}?qadam=${index + 1}`);
    },
    [pathname],
  );

  const qadamRaw = searchParams.get("qadam");
  const [lastQadam, setLastQadam] = useState<string | null>(qadamRaw);
  if (qadamRaw !== lastQadam) {
    setLastQadam(qadamRaw);
    const parsed = parseQadamParam(qadamRaw, totalQadamSteps);
    if (parsed !== null) {
      setOpenIndex(parsed < totalAccordions ? parsed : null);
    }
  }

  const advanceFromAccordion = useCallback(
    (finishedAccordionIdx: number) => {
      const nextIdx = finishedAccordionIdx + 1;
      if (nextIdx < totalAccordions) {
        setOpenIndex(nextIdx);
        syncUrlQadam(nextIdx);
        // Auto-open terminal if the next task is a terminal task
        const nextTask = lesson.tasks[nextIdx - 1];
        if (nextTask?.terminalTask) {
          setTerminalMounted(true);
          setTerminalOpen(true);
        }
        window.setTimeout(() => {
          scrollTargetIntoView(sectionRefs.current[nextIdx] ?? null);
        }, 120);
      } else {
        setOpenIndex(null);
        window.setTimeout(() => {
          scrollTargetIntoView(completionRef.current);
        }, 120);
      }
    },
    [lesson.tasks, scrollTargetIntoView, syncUrlQadam, totalAccordions],
  );

  const markTaskComplete = useCallback(
    async (taskId: string, accordionIdx: number) => {
      setCompletedTasks((prev) =>
        prev.includes(taskId) ? prev : [...prev, taskId],
      );

      // Collapse completed task and open the next one after a brief confirmation beat.
      window.setTimeout(() => {
        advanceFromAccordion(accordionIdx);
      }, 450);

      if (isGuest) return;

      try {
        await fetch("/api/lessons/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lessonId: lesson.id, taskId }),
        });
      } catch {
        // Keep optimistic UI state if offline
      }
    },
    [advanceFromAccordion, isGuest, lesson.id],
  );

  const handleCheckQuestion = useCallback(
    (task: LessonTask, accordionIdx: number) => {
      if (!task.question) return;
      const given = (answers[task.id] ?? "").trim();
      if (!given) return;

      const expected = task.question.answer.trim();
      const isCorrect = given.toLowerCase() === expected.toLowerCase();

      if (isCorrect) {
        setFeedback((prev) => ({
          ...prev,
          [task.id]: { ok: true, message: t.correctFeedback },
        }));
        void markTaskComplete(task.id, accordionIdx);
      } else {
        setFeedback((prev) => ({
          ...prev,
          [task.id]: {
            ok: false,
            message: `${t.wrongTitle} ${task.question?.explanation ?? ""}`,
          },
        }));
      }
    },
    [answers, markTaskComplete, t],
  );

  async function handleTerminalCommand(event: TerminalCommandEvent) {
    const trimmedCommand = event.command.trim();

    for (let i = 0; i < lesson.tasks.length; i += 1) {
      const task = lesson.tasks[i];
      if (!task.terminalTask || completedSet.has(task.id)) continue;

      let commandOk = true;
      let fileOk = true;

      if (task.terminalTask.matchCommand) {
        const regex = new RegExp(task.terminalTask.matchCommand);
        commandOk = regex.test(trimmedCommand) && event.result.exitCode === 0;
      }

      if (task.terminalTask.checkFile) {
        const resolved = resolvePath(
          task.terminalTask.checkFile,
          event.cwd,
          event.fs.homeDir,
        );
        fileOk = await event.fs.exists(resolved);
      }

      if (commandOk && fileOk) {
        setFeedback((prev) => ({
          ...prev,
          [task.id]: { ok: true, message: t.terminalAutoDone },
        }));
        void markTaskComplete(task.id, i + 1);
      }
    }
  }

  function handleToggleAccordion(idx: number) {
    setOpenIndex((prev) => {
      const next = prev === idx ? null : idx;
      if (next !== null) {
        syncUrlQadam(next);
      }
      return next;
    });
  }

  function handleToggleTerminal() {
    setTerminalMounted(true);
    setTerminalOpen((prev) => !prev);
  }

  const seenSlugs = new Set<string>();
  const renderText = (text: string) =>
    renderRichTextTokens(
      text,
      glossary,
      seenSlugs,
      messages.ui.close,
      messages.glossary.analogyLabel,
    );

  const renderBlock = (
    block: LessonContentBlock,
    key: number,
    scopeId: string,
  ): ReactNode => {
    switch (block.type) {
      case "paragraph":
        return <ProseParagraph key={key}>{renderText(block.text)}</ProseParagraph>;
      case "scene":
        return (
          <LessonScene
            key={`${scopeId}-scene-${key}`}
            scene={block.scene}
            labels={messages.scenes}
          />
        );
      case "diagram-tree":
        return <DiagramTree key={key} root={block.root} />;
      case "diagram-flow":
        return <DiagramFlow key={key} steps={block.steps} />;
      case "steps":
        return (
          <StepsDiagram
            key={key}
            items={block.items}
            nextLabel={t.nextStep}
            prevLabel={t.prevStep}
            renderBody={(body) => renderText(body)}
          />
        );
      case "compare":
        return (
          <CompareDiagram
            key={key}
            leftTitle={block.leftTitle}
            rightTitle={block.rightTitle}
            rows={block.rows}
          />
        );
    }
  };

  const unfinishedPrereqs = prerequisites
    .filter((p) => !p.done)
    .map((p) => ({
      id: p.id,
      title: p.title,
      href: `/darslar/${p.id}`,
    }));

  const resultPrimaryHref = nextLesson ? nextLesson.href : pathHref;
  const resultPrimaryLabel = nextLesson
    ? `${t.nextLessonPrefix}: ${nextLesson.title}`
    : t.backToPath;

  const terminalSlot = terminalMounted ? (
    <TerminalLoader
      username={username}
      userId={userId}
      isGuest={isGuest}
      onCommandExecuted={(event) => {
        void handleTerminalCommand(event);
      }}
    />
  ) : null;

  const leftColumn = (
    <>
      <LessonRoomBanner
        lessonId={lesson.id}
        learnLabel={messages.nav.learn}
        pathTitle={lesson.pathTitle}
        pathHref={pathHref}
        moduleTitle={lesson.moduleTitle}
        title={lesson.title}
        summary={summary}
        levelLabel={levelLabel}
        minutesLabel={`~${minutes} ${t.minutesUnit}`}
        tasksCountLabel={`${lesson.tasks.length} ${t.tasksUnit}`}
        completedTasks={completedTasks.length}
        totalTasks={lesson.tasks.length}
        terminalOpen={terminalOpen}
        terminalLabel={terminalOpen ? t.hideTerminal : t.showTerminal}
        onToggleTerminal={handleToggleTerminal}
        guestNotice={isGuest ? t.guestNotSaved : null}
      />

      {/* 1-vazifa: Senariy */}
      <LessonTaskAccordion
        numberLabel={formatMessage(t.taskNumber, { n: 1 })}
        title={t.scenarioTitle}
        done={scenarioDone}
        open={openIndex === 0}
        doneLabel={t.done}
        onToggle={() => handleToggleAccordion(0)}
        sectionRef={(el) => {
          sectionRefs.current[0] = el;
        }}
      >
        <LessonPrereqRow
          prefix={t.prereqQuietPrefix}
          items={unfinishedPrereqs}
        />

        <div className="flex flex-col gap-4">
          {lesson.scenarioBlocks.map((block, idx) =>
            renderBlock(block, idx, "senariy"),
          )}
        </div>

        <div className="flex justify-end border-t border-line pt-4">
          <Button
            variant={scenarioDone ? "secondary" : "primary"}
            onClick={() => {
              setScenarioDone(true);
              advanceFromAccordion(0);
            }}
          >
            {t.scenarioContinue}
          </Button>
        </div>
      </LessonTaskAccordion>

      {/* 2-vazifa .. N+1-vazifa: Lesson tasks */}
      {lesson.tasks.map((task, idx) => {
        const accordionIdx = idx + 1;
        const cleanTitle = task.title.replace(/^(Vazifa|Task)\s+\d+:\s*/i, "");
        const taskDone = completedSet.has(task.id);
        const isSimplerActive = Boolean(simplerMode[task.id]);
        const taskFeedback = feedback[task.id];
        const currentAnswer = answers[task.id] ?? "";
        const hasOptions = Boolean(
          task.question?.options && task.question.options.length > 0,
        );

        return (
          <LessonTaskAccordion
            key={task.id}
            numberLabel={formatMessage(t.taskNumber, { n: accordionIdx + 1 })}
            title={cleanTitle}
            done={taskDone}
            open={openIndex === accordionIdx}
            doneLabel={t.done}
            onToggle={() => handleToggleAccordion(accordionIdx)}
            sectionRef={(el) => {
              sectionRefs.current[accordionIdx] = el;
            }}
          >
            {task.simpler ? (
              <SimplerToggleRow
                active={isSimplerActive}
                simplerLabel={t.simplerButton}
                normalLabel={t.normalButton}
                onToggle={() =>
                  setSimplerMode((prev) => ({
                    ...prev,
                    [task.id]: !prev[task.id],
                  }))
                }
              />
            ) : null}

            <div className="flex flex-col gap-4">
              {isSimplerActive && task.simpler ? (
                <ProseParagraph>{renderText(task.simpler)}</ProseParagraph>
              ) : (
                task.blocks.map((block, bIdx) =>
                  renderBlock(block, bIdx, task.id),
                )
              )}
            </div>

            {task.terminalTask ? (
              <QuestionBox prompt={t.terminalTaskLabel}>
                <ProseParagraph>
                  {renderText(task.terminalTask.instruction)}
                </ProseParagraph>
                {taskDone ? (
                  <Notice tone="success">{t.terminalAutoDone}</Notice>
                ) : !terminalOpen ? (
                  <div>
                    <Button variant="info" onClick={handleToggleTerminal}>
                      {t.showTerminal}
                    </Button>
                  </div>
                ) : null}
              </QuestionBox>
            ) : null}

            {task.question ? (
              <LessonAnswerBlock
                sectionTitle={t.answerSectionTitle}
                prompt={task.question.prompt}
                isOptions={hasOptions}
                isCorrect={taskDone}
                canCheck={currentAnswer.trim().length > 0}
                checkLabel={t.checkAnswer}
                correctButtonLabel={t.correctButton}
                onCheck={() => handleCheckQuestion(task, accordionIdx)}
                control={
                  hasOptions ? (
                    <ChoiceList
                      options={task.question.options ?? []}
                      selected={currentAnswer}
                      disabled={taskDone}
                      onSelect={(opt) => {
                        setAnswers((prev) => ({ ...prev, [task.id]: opt }));
                        if (taskFeedback && !taskFeedback.ok) {
                          setFeedback((prev) => {
                            const copy = { ...prev };
                            delete copy[task.id];
                            return copy;
                          });
                        }
                      }}
                    />
                  ) : (
                    <Input
                      id={`q-${task.id}`}
                      label={t.answerPlaceholder}
                      placeholder={t.answerPlaceholder}
                      value={currentAnswer}
                      disabled={taskDone}
                      onChange={(event) => {
                        setAnswers((prev) => ({
                          ...prev,
                          [task.id]: event.target.value,
                        }));
                        if (taskFeedback && !taskFeedback.ok) {
                          setFeedback((prev) => {
                            const copy = { ...prev };
                            delete copy[task.id];
                            return copy;
                          });
                        }
                      }}
                    />
                  )
                }
                feedback={
                  taskFeedback && !taskFeedback.ok ? (
                    <Notice tone="error">{taskFeedback.message}</Notice>
                  ) : null
                }
              />
            ) : !task.terminalTask ? (
              <div className="flex justify-end border-t border-line pt-4">
                <Button
                  variant={taskDone ? "secondary" : "primary"}
                  onClick={() => {
                    void markTaskComplete(task.id, accordionIdx);
                  }}
                >
                  {taskDone ? t.done : t.continueStep}
                </Button>
              </div>
            ) : null}
          </LessonTaskAccordion>
        );
      })}

      <LessonCompletionCard
        sectionRef={(el) => {
          completionRef.current = el;
        }}
        allDone={allTasksDone}
        eyebrow={allTasksDone ? t.lessonCompleteTitle : t.resultTitle}
        title={lesson.title}
        learnedTitle={t.learnedTitle}
        tasks={lesson.tasks.map((task) => ({
          id: task.id,
          title: task.title.replace(/^(Vazifa|Task)\s+\d+:\s*/i, ""),
          done: completedSet.has(task.id),
        }))}
        practiceTitle={t.practiceNowTitle}
        challenges={relatedChallenges}
        solvedLabel={messages.ctf.solved}
        primaryHref={resultPrimaryHref}
        primaryLabel={resultPrimaryLabel}
        secondaryHref={pathHref}
        secondaryLabel={t.backToPath}
      />
    </>
  );

  return (
    <LessonSplitLayout
      left={leftColumn}
      right={terminalSlot}
      showRight={terminalOpen}
      resizeLabel={t.resizeTerminal}
    />
  );
}
