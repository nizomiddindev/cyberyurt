import { DailyCard, MidnightCountdown } from "@/components/ui";
import type { PublicChallengeSummary } from "@/lib/ctf/types";
import { formatDay } from "@/lib/time/today";
import { getRequestMessages } from "@/locales/server";

/** Today's challenge, the same for everyone. */
export async function DailyChallenge({
  challenge,
  today,
  compact = false,
}: {
  challenge: PublicChallengeSummary;
  today: string;
  compact?: boolean;
}) {
  const messages = await getRequestMessages();
  const t = messages.home;

  return (
    <DailyCard
      eyebrow={t.dailyTitle}
      dateLabel={formatDay(today, messages)}
      title={challenge.title}
      meta={`${messages.ctf.categoryNames[challenge.category]} · ${messages.ctf.difficulty[challenge.difficulty]} · ${challenge.points} ${messages.ctf.pointsUnit}`}
      href={`/mashq/${challenge.slug}`}
      actionLabel={t.dailySolve}
      solvedLabel={t.dailySolved}
      solved={challenge.solved}
      countdown={<MidnightCountdown label={t.dailyNext} />}
      compact={compact}
    />
  );
}
