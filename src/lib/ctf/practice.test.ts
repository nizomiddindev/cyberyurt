import { describe, expect, it } from "vitest";
import { getChallengeSummaries } from "@/lib/ctf/summaries";
import {
  getGuidedChallenges,
  getTestYourselfChallenges,
  pickForYouChallenge,
} from "@/lib/ctf/practice";
import {
  getHelpingLessonForChallenge,
  getRelatedChallengesForLessons,
} from "@/lib/lessons/paths";

describe("Practice (/mashq) shelf selectors", () => {
  it("picks the easiest unsolved challenge related to finished lessons, else falls back to daily", () => {
    const challenges = getChallengeSummaries({}, null);
    const dailySlug = challenges[challenges.length - 1].slug;

    // No finished lessons -> daily challenge
    const guestPick = pickForYouChallenge({
      challenges,
      relatedSlugs: [],
      dailySlug,
    });
    expect(guestPick?.reason).toBe("daily");
    expect(guestPick?.challenge.slug).toBe(dailySlug);

    // Finished kodlash-va-shifrlash -> easiest related unsolved (100pt easy)
    const related = getRelatedChallengesForLessons(["kodlash-va-shifrlash"]);
    const studentPick = pickForYouChallenge({
      challenges,
      relatedSlugs: related,
      dailySlug,
    });
    expect(studentPick?.reason).toBe("lesson");
    expect(studentPick?.challenge.difficulty).toBe("easy");
    expect(related).toContain(studentPick?.challenge.slug);

    // When all related are solved -> falls back to daily
    const solvedAllRelated = getChallengeSummaries(
      Object.fromEntries(related.map((slug) => [slug, 100])),
      null,
    );
    const fallbackPick = pickForYouChallenge({
      challenges: solvedAllRelated,
      relatedSlugs: related,
      dailySlug,
    });
    expect(fallbackPick?.reason).toBe("daily");
    expect(fallbackPick?.challenge.slug).toBe(dailySlug);
  });

  it("builds Yordam bilan (easy with lesson) and O‘zingni sina (medium/hard) shelves", () => {
    const challenges = getChallengeSummaries({}, null);
    const helpingMap = new Map<string, { id: string; title: string }>();
    for (const c of challenges) {
      const lesson = getHelpingLessonForChallenge(c.slug);
      if (lesson) helpingMap.set(c.slug, { id: lesson.id, title: lesson.title });
    }

    const guided = getGuidedChallenges(challenges, helpingMap, 6);
    expect(guided.length).toBe(6);
    expect(guided.every((g) => g.challenge.difficulty === "easy")).toBe(true);
    expect(guided.every((g) => g.lessonId.length > 0)).toBe(true);

    const harder = getTestYourselfChallenges(challenges, 6);
    expect(harder.length).toBe(6);
    expect(
      harder.every((c) => c.difficulty === "medium" || c.difficulty === "hard"),
    ).toBe(true);
  });
});
