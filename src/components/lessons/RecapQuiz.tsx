"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Notice,
  RecapQuestionCard,
  RecapResultCard,
  type RecapReviewLesson,
} from "@/components/ui";
import { shuffleList, type RecapQuestionItem } from "@/lib/lessons/recap";
import { useMessages } from "@/locales/client";

export function RecapQuiz({
  questions,
  pathHref,
}: {
  questions: RecapQuestionItem[];
  pathHref: string;
}) {
  const messages = useMessages();
  const t = messages.lessons;
  const [attempt, setAttempt] = useState(0);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [wrongLessons, setWrongLessons] = useState<RecapReviewLesson[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const didInteract = useRef(false);

  const activeQuestions = useMemo(() => {
    if (attempt === 0) return questions;
    return questions.map((q, qIdx) => ({
      ...q,
      options: shuffleList(q.options, attempt * 997 + qIdx * 31 + 17),
    }));
  }, [questions, attempt]);

  const finished = index >= activeQuestions.length;

  useEffect(() => {
    if (!didInteract.current) return;
    headingRef.current?.focus();
  }, [index, attempt]);

  if (activeQuestions.length === 0) {
    return <Notice>{t.recapEmpty}</Notice>;
  }

  function handleRetry() {
    didInteract.current = true;
    setAttempt((prev) => prev + 1);
    setIndex(0);
    setSelected("");
    setSubmitted(false);
    setScore(0);
    setWrongLessons([]);
  }

  if (finished) {
    return (
      <RecapResultCard
        scoreLabel={t.recapScoreLabel}
        scoreText={`${score} / ${activeQuestions.length}`}
        allRightText={t.recapAllRight}
        reviewTitle={t.recapReviewTitle}
        reviewHint={t.recapReviewHint}
        wrongLessons={wrongLessons}
        retryLabel={t.recapRetry}
        backHref={pathHref}
        backLabel={t.backToPath}
        headingRef={headingRef}
        onRetry={handleRetry}
      />
    );
  }

  const current = activeQuestions[index];
  const isCorrect = selected.trim().toLowerCase() === current.answer.trim().toLowerCase();
  const isLast = index === activeQuestions.length - 1;

  function handlePrimaryAction() {
    didInteract.current = true;
    if (!submitted) {
      if (!selected) return;
      setSubmitted(true);
      if (isCorrect) {
        setScore((prev) => prev + 1);
      } else {
        setWrongLessons((prev) =>
          prev.some((l) => l.lessonId === current.lessonId)
            ? prev
            : [
                ...prev,
                {
                  lessonId: current.lessonId,
                  lessonTitle: current.lessonTitle,
                  href: `/darslar/${current.lessonId}`,
                },
              ],
        );
      }
      return;
    }

    setIndex((prev) => prev + 1);
    setSelected("");
    setSubmitted(false);
  }

  const primaryLabel = !submitted
    ? t.checkAnswer
    : isLast
      ? t.recapFinish
      : t.recapNext;

  return (
    <RecapQuestionCard
      stepCounterLabel={`${index + 1} / ${activeQuestions.length}`}
      stepIndex={index}
      totalSteps={activeQuestions.length}
      lessonTitle={current.lessonTitle}
      prompt={current.prompt}
      options={current.options}
      selectedOption={selected}
      submitted={submitted}
      isCorrect={isCorrect}
      correctAnswer={current.answer}
      explanation={current.explanation}
      correctFeedback={t.correctFeedback}
      wrongTitle={t.wrongTitle}
      primaryLabel={primaryLabel}
      headingRef={headingRef}
      onSelect={setSelected}
      onPrimaryAction={handlePrimaryAction}
    />
  );
}
