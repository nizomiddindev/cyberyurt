"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, FolderDown } from "lucide-react";
import {
  Button,
  Card,
  ChallengeFileLink,
  ChallengeRoomBanner,
  HelpingLessonBanner,
  HintRow,
  Input,
  LessonSplitLayout,
  LinkButton,
  Notice,
  ProseParagraph,
  Stack,
  TakeawayCard,
  type NoticeTone,
} from "@/components/ui";
import { TerminalLoader } from "@/components/terminal/TerminalLoader";
import type { TerminalSeedRequest } from "@/components/terminal/Terminal";
import type {
  ChallengeTakeaway,
  PublicChallengeDetail,
  PublicChallengeHint,
} from "@/lib/ctf/types";
import { useMessages } from "@/locales/client";

async function fetchChallengeFiles(
  slug: string,
  fileNames: string[],
): Promise<{ name: string; bytes: Uint8Array }[]> {
  const loadedFiles: { name: string; bytes: Uint8Array }[] = [];
  for (const fileName of fileNames) {
    const res = await fetch(
      `/api/challenges/${encodeURIComponent(slug)}/files/${encodeURIComponent(fileName)}`,
    );
    if (!res.ok) continue;
    const buf = await res.arrayBuffer();
    loadedFiles.push({ name: fileName, bytes: new Uint8Array(buf) });
  }
  return loadedFiles;
}

export interface ChallengeRunnerProps {
  challenge: PublicChallengeDetail;
  username: string;
  userId: string | null;
  isGuest: boolean;
  /** Next challenge the student has not solved yet. */
  next: { slug: string; title: string } | null;
  /** Related lesson from content/paths.yaml that helps solve this challenge. */
  helpingLesson?: { id: string; title: string } | null;
}

export function ChallengeRunner({
  challenge,
  username,
  userId,
  isGuest,
  next,
  helpingLesson,
}: ChallengeRunnerProps) {
  const messages = useMessages();
  const t = messages.ctf;
  const lt = messages.lessons;

  const [showTerminal, setShowTerminal] = useState(true);
  const [hints, setHints] = useState<PublicChallengeHint[]>(challenge.hints);
  const [unlockingHintId, setUnlockingHintId] = useState<string | null>(null);
  const [hintError, setHintError] = useState<string | null>(null);
  const [solved, setSolved] = useState(challenge.solved);
  const [takeaway, setTakeaway] = useState<ChallengeTakeaway | null>(challenge.takeaway);
  const [flagInput, setFlagInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [feedbackTone, setFeedbackTone] = useState<NoticeTone>("info");
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [loadNotice, setLoadNotice] = useState<string | null>(null);
  const [seedRequest, setSeedRequest] = useState<TerminalSeedRequest | null>(
    null,
  );

  // Put the challenge files into ~/challenges/<slug>/ as soon as the page opens.
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const files = await fetchChallengeFiles(challenge.slug, challenge.files);
        if (cancelled || files.length === 0) return;
        setSeedRequest({
          id: Date.now(),
          targetDir: `~/challenges/${challenge.slug}`,
          files,
          onlyIfMissing: true,
        });
      } catch {
        // Automatic loading is a convenience; the button still works.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [challenge.slug, challenge.files]);

  async function handleLoadIntoTerminal() {
    setLoadingFiles(true);
    setLoadNotice(null);
    setShowTerminal(true);

    try {
      const loadedFiles = await fetchChallengeFiles(
        challenge.slug,
        challenge.files,
      );

      const targetDir = `~/challenges/${challenge.slug}`;
      setSeedRequest({
        id: Date.now(),
        targetDir,
        files: loadedFiles,
      });
    } catch {
      setLoadNotice(t.statusError);
    } finally {
      setLoadingFiles(false);
    }
  }

  async function handleUnlockHint(hintId: string) {
    setUnlockingHintId(hintId);
    setHintError(null);
    try {
      const res = await fetch("/api/ctf/hint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: challenge.slug, hintId }),
      });
      if (!res.ok) {
        setHintError(t.hintError);
        return;
      }
      const data = (await res.json()) as {
        hintId: string;
        text: string;
        cost: number;
      };
      setHints((prev) =>
        prev.map((h) =>
          h.id === data.hintId ? { ...h, unlocked: true, text: data.text } : h,
        ),
      );
    } catch {
      setHintError(t.hintError);
    } finally {
      setUnlockingHintId(null);
    }
  }

  async function handleSubmitFlag(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!flagInput.trim()) return;

    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/ctf/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: challenge.slug,
          flag: flagInput.trim(),
        }),
      });
      const data = (await res.json()) as {
        status?: string;
        pointsAwarded?: number;
        takeaway?: ChallengeTakeaway | null;
      };
      if (data.takeaway) setTakeaway(data.takeaway);

      if (res.status === 429 || data.status === "rate_limited") {
        setFeedbackTone("info");
        setFeedback(t.statusRateLimited);
      } else if (data.status === "correct") {
        setSolved(true);
        const pts = data.pointsAwarded ?? challenge.points;
        setFeedbackTone("success");
        setFeedback(
          isGuest ? t.statusCorrectGuest : `${t.statusCorrect} +${pts} ${t.statusCorrectPoints}`,
        );
      } else if (data.status === "already_solved") {
        setSolved(true);
        setFeedbackTone("success");
        setFeedback(t.statusAlreadySolved);
      } else if (data.status === "no_profile") {
        setFeedbackTone("info");
        setFeedback(t.statusNoProfile);
      } else if (data.status === "wrong") {
        setFeedbackTone("error");
        setFeedback(t.statusWrong);
      } else {
        setFeedbackTone("info");
        setFeedback(t.statusError);
      }
    } catch {
      setFeedbackTone("info");
      setFeedback(t.statusError);
    } finally {
      setSubmitting(false);
    }
  }

  const statsLabel =
    challenge.solvesCount !== null
      ? challenge.solvesCount > 0
        ? `${challenge.solvesCount} ${t.solvedBy}`
        : t.solvedByNobody
      : null;

  const firstSolverLabel = challenge.firstSolver
    ? `${t.firstSolver}: ${challenge.firstSolver}`
    : null;

  const leftColumn = (
    <Stack gap="md">
      <ChallengeRoomBanner
        practiceLabel={t.title}
        category={challenge.category}
        categoryLabel={t.categoryNames[challenge.category]}
        title={challenge.title}
        difficulty={challenge.difficulty}
        difficultyLabel={t.difficulty[challenge.difficulty]}
        pointsLabel={`${challenge.points} ${t.pointsUnit}`}
        solved={solved}
        solvedLabel={t.solved}
        statsLabel={statsLabel}
        firstSolverLabel={firstSolverLabel}
        terminalOpen={showTerminal}
        terminalLabel={showTerminal ? lt.hideTerminal : lt.showTerminal}
        onToggleTerminal={() => setShowTerminal((prev) => !prev)}
      />

      {isGuest ? <Notice>{t.guestNotSaved}</Notice> : null}

      {helpingLesson ? (
        <HelpingLessonBanner
          label={t.helpingLessonLabel}
          lessonTitle={helpingLesson.title}
          href={`/darslar/${helpingLesson.id}`}
        />
      ) : null}

      <Card raised>
        <ProseParagraph>{challenge.description}</ProseParagraph>
      </Card>

      {challenge.files.length > 0 ? (
        <Card title={t.filesTitle} raised>
          <Stack gap="md">
            <Stack direction="row" gap="sm">
              <Button
                variant="info"
                onClick={() => {
                  void handleLoadIntoTerminal();
                }}
                disabled={loadingFiles}
              >
                <FolderDown size={16} aria-hidden="true" />
                <span>{t.loadIntoTerminal}</span>
              </Button>
              {challenge.files.map((fileName) => (
                <ChallengeFileLink
                  key={fileName}
                  href={`/api/challenges/${encodeURIComponent(challenge.slug)}/files/${encodeURIComponent(fileName)}`}
                  fileName={fileName}
                />
              ))}
            </Stack>
            {loadNotice ? <Notice>{loadNotice}</Notice> : null}
          </Stack>
        </Card>
      ) : null}

      <Card title={t.flagTitle} raised>
        <form onSubmit={(event) => void handleSubmitFlag(event)}>
          <Stack gap="md">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
              <div className="min-w-0 flex-1">
                <Input
                  id="ctf-flag-input"
                  label={t.flagLabel}
                  placeholder={t.flagPlaceholder}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  value={flagInput}
                  onChange={(event) => setFlagInput(event.target.value)}
                  disabled={submitting}
                />
              </div>
              <div className="shrink-0">
                <Button
                  type="submit"
                  variant={solved ? "secondary" : "primary"}
                  disabled={submitting}
                >
                  {solved ? (
                    <>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{t.solved}</span>
                    </>
                  ) : (
                    t.submitFlag
                  )}
                </Button>
              </div>
            </div>
            {feedback ? <Notice tone={feedbackTone}>{feedback}</Notice> : null}
          </Stack>
        </form>
      </Card>

      {hints.length > 0 ? (
        <Card title={t.hintsTitle} raised>
          <Stack gap="sm">
            {hints.map((hint, idx) => (
              <HintRow
                key={hint.id}
                title={`${t.hintItemPrefix} ${idx + 1}`}
                costLabel={`-${hint.cost} ${t.hintCostSuffix}`}
                unlockLabel={t.unlockHint}
                unlocked={hint.unlocked}
                text={hint.text}
                loading={unlockingHintId === hint.id}
                commandLabels={{ copy: messages.tools.copy, copied: messages.tools.copied }}
                onUnlock={() => {
                  void handleUnlockHint(hint.id);
                }}
              />
            ))}
            {hintError ? <Notice tone="error">{hintError}</Notice> : null}
          </Stack>
        </Card>
      ) : null}

      {solved && takeaway ? (
        <TakeawayCard
          title={t.takeawayTitle}
          items={[
            { label: t.takeawayWhat, text: takeaway.what },
            { label: t.takeawayLife, text: takeaway.life },
            { label: t.takeawayDefend, text: takeaway.defend },
          ]}
        />
      ) : null}

      {solved && next ? (
        <Stack direction="row" gap="sm">
          <LinkButton href={`/mashq/${next.slug}`} variant="primary">
            <span>
              {t.nextChallenge}: {next.title}
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </LinkButton>
        </Stack>
      ) : null}
    </Stack>
  );

  const rightColumn = (
    <TerminalLoader
      username={username}
      userId={userId}
      isGuest={isGuest}
      seedRequest={seedRequest}
      onSeedComplete={(targetDir) => {
        setLoadNotice(`${t.loadedIntoTerminal}: ${targetDir}/`);
      }}
    />
  );

  return (
    <LessonSplitLayout
      left={leftColumn}
      right={rightColumn}
      showRight={showTerminal}
      resizeLabel={lt.resizeTerminal}
    />
  );
}
