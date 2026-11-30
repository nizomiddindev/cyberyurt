"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ChoiceList,
  CompareDiagram,
  DiagramFlow,
  DiagramTree,
  Input,
  LessonBottomBar,
  LessonPlayerShell,
  LessonResultStep,
  LessonScene,
  LessonStepBody,
  Notice,
  ProseParagraph,
  QuestionBox,
  StepsDiagram,
  type LessonRelatedChallenge,
  type LessonStepNavItem,
} from "@/components/ui";
import { TerminalLoader } from "@/components/terminal/TerminalLoader";
import type { TerminalCommandEvent } from "@/components/terminal/Terminal";
import { renderRichTextTokens } from "@/components/lessons/RichText";
import {
  buildLessonSteps,
  getFirstUnfinishedStepIndex,
  parseQadamParam,
} from "@/lib/lessons/steps";
import { resolvePath } from "@/lib/terminal/path";
import type {
  GlossaryEntry,
  Lesson,
  LessonContentBlock,
  LessonTask,
} from "@/lib/lessons/types";
import { getMessages } from "@/locales";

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

const MESSAGES = getMessages();

export function LessonRunner({
  lesson,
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
  const messages = MESSAGES;
  const t = messages.lessons;
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const steps = useMemo(
    () =>
      buildLessonSteps(lesson, {
        scenarioTitle: t.scenarioTitle,
        resultTitle: t.resultTitle,
      }),
    [lesson, t],
  );

  // Initial step computed once from initial server progress when ?qadam= is absent.
  const defaultStepIndex = useMemo(
    () => getFirstUnfinishedStepIndex(lesson, initialCompletedTaskIds),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lesson.id],
  );

  const qadamParam = searchParams.get("qadam");
  const parsedFromUrl = parseQadamParam(qadamParam, steps.length);
  const stepIndex = parsedFromUrl ?? defaultStepIndex;
  const currentStep = steps[stepIndex] ?? steps[0];

  const [completedTasks, setCompletedTasks] = useState<string[]>(
    initialCompletedTaskIds,
  );
  const [simplerMode, setSimplerMode] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<
    Record<string, { ok: boolean; message: string }>
  >({});

  // Keep terminal mounted once visited so files and shell session survive step switches.
  const hasAnyTerminalTask = useMemo(
    () => steps.some((s) => s.hasTerminalTask),
    [steps],
  );
  const [terminalMounted, setTerminalMounted] = useState<boolean>(
    () => currentStep.hasTerminalTask,
  );

  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousStepRef = useRef<number>(stepIndex);

  const completedSet = useMemo(() => new Set(completedTasks), [completedTasks]);

  // Write initial ?qadam= via replaceState when opened without parameter so reload stays on step.
  useEffect(() => {
    if (parsedFromUrl === null && typeof window !== "undefined") {
      const nextUrl = `${pathname}?qadam=${defaultStepIndex + 1}`;
      window.history.replaceState(null, "", nextUrl);
    }
  }, [defaultStepIndex, parsedFromUrl, pathname]);

  // Move focus to the step heading whenever the active step changes.
  useEffect(() => {
    if (previousStepRef.current !== stepIndex) {
      previousStepRef.current = stepIndex;
      headingRef.current?.focus();
      window.scrollTo({ top: 0 });
    }
  }, [stepIndex]);

  const goToStep = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(steps.length - 1, targetIndex));
      if (steps[clamped]?.hasTerminalTask || currentStep.hasTerminalTask) {
        setTerminalMounted(true);
      }
      if (typeof window !== "undefined") {
        window.history.pushState(null, "", `${pathname}?qadam=${clamped + 1}`);
      }
    },
    [currentStep.hasTerminalTask, pathname, steps],
  );

  const markTaskComplete = useCallback(
    async (taskId: string) => {
      setCompletedTasks((prev) =>
        prev.includes(taskId) ? prev : [...prev, taskId],
      );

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
    [isGuest, lesson.id],
  );

  const handleCheckQuestion = useCallback(
    (task: LessonTask) => {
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
        void markTaskComplete(task.id);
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

    for (const task of lesson.tasks) {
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
        void markTaskComplete(task.id);
      }
    }
  }

  // Primary action for the current step (used by both sticky bar and Enter shortcut).
  const activeTask = currentStep.task;
  const activeTaskDone = activeTask ? completedSet.has(activeTask.id) : false;
  const activeAnswer = activeTask ? (answers[activeTask.id] ?? "").trim() : "";

  let primaryLabel: string | undefined;
  let primaryDisabled = false;
  let showPrimaryArrow = false;
  let primaryAction: (() => void) | undefined;

  if (currentStep.kind === "scenario") {
    primaryLabel = t.continueStep;
    showPrimaryArrow = true;
    primaryAction = () => goToStep(stepIndex + 1);
  } else if (currentStep.kind === "task" && activeTask) {
    if (activeTaskDone) {
      primaryLabel = t.continueStep;
      showPrimaryArrow = true;
      primaryAction = () => goToStep(stepIndex + 1);
    } else if (activeTask.question) {
      primaryLabel = t.checkAnswer;
      primaryDisabled = activeAnswer.length === 0;
      primaryAction = () => handleCheckQuestion(activeTask);
    } else if (activeTask.terminalTask) {
      primaryLabel = t.terminalWaitHint;
      primaryDisabled = true;
      primaryAction = () => goToStep(stepIndex + 1);
    } else {
      primaryLabel = t.continueStep;
      showPrimaryArrow = true;
      primaryAction = () => goToStep(stepIndex + 1);
    }
  }

  // Enter = primary button (never intercepts terminal, links, buttons, or dialogs).
  useEffect(() => {
    if (!primaryAction || primaryDisabled) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Enter" || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest(".xterm") || target.closest('[role="dialog"]')) return;
      if (
        (target.tagName === "BUTTON" && target.getAttribute("role") !== "radio") ||
        target.tagName === "A" ||
        target.tagName === "TEXTAREA"
      ) {
        return;
      }
      event.preventDefault();
      primaryAction?.();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [primaryAction, primaryDisabled]);

  const seenSlugs = new Set<string>();
  const renderText = (text: string) =>
    renderRichTextTokens(
      text,
      glossary,
      seenSlugs,
      messages.ui.close,
      messages.glossary.analogyLabel,
    );

  const renderBlock = (block: LessonContentBlock, key: number): ReactNode => {
    switch (block.type) {
      case "paragraph":
        return <ProseParagraph key={key}>{renderText(block.text)}</ProseParagraph>;
      case "scene":
        return (
          <LessonScene
            key={`${currentStep.id}-scene-${key}`}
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

  const navSteps: LessonStepNavItem[] = steps.map((step) => ({
    index: step.index,
    title: step.title,
    current: step.index === stepIndex,
    done:
      step.kind === "scenario"
        ? stepIndex > 0 || completedTasks.length > 0
        : step.kind === "task"
          ? completedSet.has(step.id)
          : lesson.tasks.length > 0 &&
            lesson.tasks.every((task) => completedSet.has(task.id)),
  }));

  const unfinishedPrereqs = prerequisites
    .filter((p) => !p.done)
    .map((p) => ({
      id: p.id,
      title: p.title,
      href: `/darslar/${p.id}`,
    }));

  const shouldRenderTerminal =
    hasAnyTerminalTask && (terminalMounted || currentStep.hasTerminalTask);

  const terminalSlot = shouldRenderTerminal ? (
    <TerminalLoader
      username={username}
      userId={userId}
      isGuest={isGuest}
      onCommandExecuted={(event) => {
        void handleTerminalCommand(event);
      }}
    />
  ) : null;

  const isSimplerActive = activeTask ? Boolean(simplerMode[activeTask.id]) : false;
  const activeFeedback = activeTask ? feedback[activeTask.id] : undefined;

  const bottomBar = (
    <LessonBottomBar
      canGoBack={stepIndex > 0}
      backLabel={t.backStep}
      onBack={() => goToStep(stepIndex - 1)}
      hasSimpler={Boolean(activeTask?.simpler)}
      simplerActive={isSimplerActive}
      simplerLabel={t.simplerButton}
      normalLabel={t.normalButton}
      onToggleSimpler={() => {
        if (!activeTask) return;
        setSimplerMode((prev) => ({
          ...prev,
          [activeTask.id]: !prev[activeTask.id],
        }));
      }}
      canSkip={currentStep.kind === "task" && !activeTaskDone}
      skipLabel={t.skipStep}
      onSkip={() => goToStep(stepIndex + 1)}
      primaryLabel={primaryLabel}
      primaryDisabled={primaryDisabled}
      onPrimary={primaryAction}
      showPrimaryArrow={showPrimaryArrow}
    />
  );

  const resultPrimaryHref = nextLesson ? nextLesson.href : pathHref;
  const resultPrimaryLabel = nextLesson
    ? `${t.nextLessonPrefix}: ${nextLesson.title}`
    : t.backToPath;

  return (
    <LessonPlayerShell
      backHref={pathHref}
      backLabel={lesson.pathTitle}
      lessonTitle={lesson.title}
      progressText={`${completedTasks.length}/${lesson.tasks.length} ${t.tasksUnit}`}
      guestNotice={isGuest ? t.guestNotSaved : null}
      steps={navSteps}
      onSelectStep={goToStep}
      showTerminal={currentStep.hasTerminalTask}
      terminalSlot={terminalSlot}
      bottomBar={bottomBar}
    >
      {currentStep.kind === "scenario" ? (
        <LessonStepBody
          eyebrow={`${t.stepLabel} 1 / ${steps.length}`}
          title={t.scenarioTitle}
          headingRef={headingRef}
          prereqPrefix={t.prereqQuietPrefix}
          unfinishedPrereqs={unfinishedPrereqs}
        >
          {lesson.scenarioBlocks.map(renderBlock)}
        </LessonStepBody>
      ) : currentStep.kind === "task" && activeTask ? (
        <LessonStepBody
          eyebrow={`${t.stepLabel} ${stepIndex + 1} / ${steps.length}`}
          title={activeTask.title}
          headingRef={headingRef}
        >
          {isSimplerActive && activeTask.simpler ? (
            <ProseParagraph>{renderText(activeTask.simpler)}</ProseParagraph>
          ) : (
            activeTask.blocks.map(renderBlock)
          )}

          {activeTask.terminalTask ? (
            <QuestionBox prompt={t.terminalTaskLabel}>
              <ProseParagraph>
                {renderText(activeTask.terminalTask.instruction)}
              </ProseParagraph>
              {activeTaskDone ? (
                <Notice tone="success">{t.terminalAutoDone}</Notice>
              ) : null}
            </QuestionBox>
          ) : null}

          {activeTask.question ? (
            <QuestionBox prompt={activeTask.question.prompt}>
              {activeTask.question.options &&
              activeTask.question.options.length > 0 ? (
                <ChoiceList
                  options={activeTask.question.options}
                  selected={answers[activeTask.id] ?? ""}
                  onSelect={(opt) => {
                    setAnswers((prev) => ({ ...prev, [activeTask.id]: opt }));
                    if (activeFeedback && !activeFeedback.ok) {
                      setFeedback((prev) => {
                        const copy = { ...prev };
                        delete copy[activeTask.id];
                        return copy;
                      });
                    }
                  }}
                />
              ) : (
                <Input
                  id={`q-${activeTask.id}`}
                  label={t.answerPlaceholder}
                  value={answers[activeTask.id] ?? ""}
                  onChange={(event) => {
                    setAnswers((prev) => ({
                      ...prev,
                      [activeTask.id]: event.target.value,
                    }));
                    if (activeFeedback && !activeFeedback.ok) {
                      setFeedback((prev) => {
                        const copy = { ...prev };
                        delete copy[activeTask.id];
                        return copy;
                      });
                    }
                  }}
                />
              )}

              {activeFeedback ? (
                <Notice tone={activeFeedback.ok ? "success" : "error"}>
                  {activeFeedback.message}
                </Notice>
              ) : activeTaskDone ? (
                <Notice tone="success">{t.correctFeedback}</Notice>
              ) : null}
            </QuestionBox>
          ) : null}
        </LessonStepBody>
      ) : (
        <LessonResultStep
          eyebrow={t.resultTitle}
          title={lesson.title}
          headingRef={headingRef}
          learnedTitle={t.learnedTitle}
          tasks={lesson.tasks.map((task) => ({
            id: task.id,
            title: task.title,
            done: completedSet.has(task.id),
          }))}
          practiceTitle={t.practiceNowTitle}
          challenges={relatedChallenges}
          solvedLabel={messages.ctf.solved}
          primaryHref={resultPrimaryHref}
          primaryLabel={resultPrimaryLabel}
        />
      )}
    </LessonPlayerShell>
  );
}
