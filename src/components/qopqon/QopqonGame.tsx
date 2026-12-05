"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  ClueList,
  Notice,
  ProseParagraph,
  QopqonAnswers,
  QopqonResult,
  QopqonStage,
  RoundDots,
  Stack,
  type QopqonStagePart,
  type QopqonStageView,
} from "@/components/ui";
import { caseClues, pickRound, type QopqonCase, type QopqonVerdict } from "@/lib/qopqon/types";
import { useMessages } from "@/locales/client";

const ROUND_SIZE = 8;
const MIN_SAFE = 3;

/** Gives every piece with a clue its number, in the same order as caseClues(). */
function toStage(item: QopqonCase): QopqonStageView {
  let next = 1;
  const part = (text: string, clue?: string): QopqonStagePart =>
    clue ? { text, clueNumber: next++ } : { text };
  return {
    kind: item.kind,
    from: part(item.from, item.fromClue),
    address: item.address ? part(item.address, item.addressClue) : undefined,
    subject: item.subject ? part(item.subject, item.subjectClue) : undefined,
    body: item.body.map((piece) => part(piece.text, piece.clue)),
  };
}

export function QopqonGame({ cases }: { cases: QopqonCase[] }) {
  const t = useMessages().qopqon;
  const [round, setRound] = useState<QopqonCase[] | null>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<QopqonVerdict | null>(null);
  const [results, setResults] = useState<boolean[]>([]);

  function start() {
    setRound(pickRound(cases, Date.now(), ROUND_SIZE, MIN_SAFE));
    setIndex(0);
    setAnswer(null);
    setResults([]);
  }

  if (!round) {
    return (
      <Card>
        <Stack gap="md">
          <ProseParagraph>{t.intro}</ProseParagraph>
          <Stack direction="row" gap="sm">
            <Button onClick={start}>
              <span>{t.start}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Badge>
              {ROUND_SIZE} {t.messagesUnit}
            </Badge>
          </Stack>
        </Stack>
      </Card>
    );
  }

  if (index >= round.length) {
    const score = results.filter(Boolean).length;
    const verdict =
      score === round.length ? t.resultAll : score >= round.length - 2 ? t.resultGood : t.resultLow;
    return (
      <Stack gap="md">
        <QopqonResult
          score={score}
          total={round.length}
          verdict={verdict}
          rows={round.map((item, i) => ({
            id: item.id,
            title: item.subject ?? item.from,
            answer: item.verdict === "xavfli" ? t.danger : t.safe,
            correct: results[i],
          }))}
        />
        <Stack direction="row" gap="sm">
          <Button onClick={start}>
            <RotateCcw size={16} aria-hidden="true" />
            <span>{t.again}</span>
          </Button>
        </Stack>
      </Stack>
    );
  }

  const item = round[index];
  const correct = answer !== null && answer === item.verdict;
  const tone = item.verdict === "xavfli" ? "bad" : "ok";
  const clues = caseClues(item).map((clue, i) => ({ number: i + 1, ...clue }));

  function handleAnswer(value: QopqonVerdict) {
    setAnswer(value);
    setResults((prev) => [...prev, value === item.verdict]);
  }

  function handleNext() {
    setIndex((prev) => prev + 1);
    setAnswer(null);
  }

  // While an answer is shown its own dot is already coloured.
  return (
    <Stack gap="md">
      <Stack direction="row" gap="sm">
        <RoundDots
          total={round.length}
          results={results}
          label={`${index + 1} / ${round.length}`}
        />
        <Badge>
          {index + 1} / {round.length}
        </Badge>
      </Stack>

      <ProseParagraph>{item.context}</ProseParagraph>

      <QopqonStage
        key={item.id}
        view={toStage(item)}
        tone={answer ? tone : null}
        labels={{ from: t.from, subject: t.subject, sms: t.sms, chat: t.chat }}
      />

      {answer === null ? (
        <QopqonAnswers safeLabel={t.safe} dangerLabel={t.danger} onAnswer={handleAnswer} />
      ) : (
        <Stack gap="md">
          <Notice tone={correct ? "success" : "error"}>
            {correct ? t.correct : t.wrong} {item.verdict === "xavfli" ? t.wasDanger : t.wasSafe}{" "}
            {item.explain}
          </Notice>
          <ClueList items={clues} tone={tone} />
          <Stack direction="row" gap="sm">
            <Button onClick={handleNext}>
              <span>{index + 1 < round.length ? t.next : t.finish}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </Stack>
        </Stack>
      )}
    </Stack>
  );
}
