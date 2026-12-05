"use client";

import { useEffect, useRef, useState } from "react";
import { StartQuizCard, StartResultCard } from "@/components/ui";
import {
  GOAL_OPTIONS,
  LEVEL_OPTIONS,
  START_QUESTION_ORDER,
  recommendStart,
  type ExperienceLevel,
  type StartAnswers,
  type StartGoal,
  type StartQuestionId,
} from "@/lib/start/recommend";
import { useMessages } from "@/locales/client";

export interface StartCatalogEntry {
  lessonId: string;
  lessonTitle: string;
  pathId: string;
  pathTitle: string;
}

export function StartQuiz({
  catalog,
}: {
  catalog: Record<string, StartCatalogEntry>;
}) {
  const messages = useMessages();
  const t = messages.start;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<StartAnswers>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const didInteract = useRef(false);

  const isDone = step >= START_QUESTION_ORDER.length;

  useEffect(() => {
    if (!didInteract.current) return;
    headingRef.current?.focus();
  }, [step]);

  function handleSelect(questionId: StartQuestionId, value: string) {
    didInteract.current = true;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
    setStep((prev) => prev + 1);
  }

  function handleBack() {
    didInteract.current = true;
    setStep((prev) => Math.max(0, prev - 1));
  }

  function handleRestart() {
    didInteract.current = true;
    setAnswers({});
    setStep(0);
  }

  if (isDone) {
    const complete: StartAnswers = {
      files: (answers.files as ExperienceLevel) ?? "none",
      terminal: (answers.terminal as ExperienceLevel) ?? "none",
      internet: (answers.internet as ExperienceLevel) ?? "none",
      safety: (answers.safety as ExperienceLevel) ?? "none",
      goal: (answers.goal as StartGoal) ?? "basics",
    };
    const rec = recommendStart(complete);
    const meta = catalog[rec.lessonId];

    return (
      <StartResultCard
        eyebrow={t.resultEyebrow}
        pathLabel={t.pathLabel}
        pathTitle={meta?.pathTitle ?? rec.pathId}
        lessonTitle={meta?.lessonTitle ?? rec.lessonId}
        reason={t.reasons[rec.reasonKey]}
        startHref={`/darslar/${rec.lessonId}`}
        startLabel={t.startButton}
        restartLabel={t.restartButton}
        headingRef={headingRef}
        onRestart={handleRestart}
      />
    );
  }

  const questionId = START_QUESTION_ORDER[step];
  const optionKeys =
    questionId === "goal" ? GOAL_OPTIONS : LEVEL_OPTIONS;
  const options = optionKeys.map((key) => ({
    value: key,
    label:
      questionId === "goal"
        ? t.questions.goal.options[key as StartGoal]
        : t.questions[questionId].options[key as ExperienceLevel],
  }));

  return (
    <StartQuizCard
      stepIndex={step}
      totalSteps={START_QUESTION_ORDER.length}
      stepCounterLabel={`${step + 1} / ${START_QUESTION_ORDER.length}`}
      question={t.questions[questionId].prompt}
      options={options}
      selectedValue={answers[questionId]}
      backLabel={t.backButton}
      canGoBack={step > 0}
      headingRef={headingRef}
      onSelect={(val) => handleSelect(questionId, val)}
      onBack={handleBack}
    />
  );
}
