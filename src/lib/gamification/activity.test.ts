import { describe, expect, it } from "vitest";
import { getDailySlug } from "@/lib/ctf/daily";
import {
  buildCurrentWeek,
  buildHeatmap,
  computeStreak,
  countSolvesInCurrentWeek,
  dayFromNumber,
  dayNumber,
  tashkentDay,
} from "@/lib/gamification/activity";
import { getRankTitle } from "@/lib/gamification/titles";

describe("Tashkent days", () => {
  it("changes the day at midnight in Tashkent, not in UTC", () => {
    expect(tashkentDay("2026-11-28T18:59:59Z")).toBe("2026-11-28");
    expect(tashkentDay("2026-11-28T19:00:00Z")).toBe("2026-11-29");
  });

  it("converts days to numbers and back, across month and leap-year ends", () => {
    for (const day of ["2026-01-01", "2026-12-31", "2028-02-29", "1970-01-01"]) {
      expect(dayFromNumber(dayNumber(day))).toBe(day);
    }
    expect(dayNumber("2027-01-01") - dayNumber("2026-12-31")).toBe(1);
  });
});

describe("streak", () => {
  it("counts days in a row ending today or yesterday", () => {
    expect(computeStreak([], "2026-11-29")).toEqual({ current: 0, longest: 0 });
    expect(computeStreak(["2026-11-29"], "2026-11-29")).toEqual({ current: 1, longest: 1 });
    expect(computeStreak(["2026-11-27", "2026-11-28"], "2026-11-29").current).toBe(2);
    expect(computeStreak(["2026-11-26", "2026-11-27"], "2026-11-29").current).toBe(0);
  });

  it("ignores duplicates and order, and remembers the longest run", () => {
    const days = ["2026-11-29", "2026-11-10", "2026-11-09", "2026-11-08", "2026-11-29", "2026-11-28"];
    expect(computeStreak(days, "2026-11-29")).toEqual({ current: 2, longest: 3 });
  });

  it("works across New Year", () => {
    expect(computeStreak(["2026-12-31", "2027-01-01"], "2027-01-01")).toEqual({ current: 2, longest: 2 });
  });
});

describe("heatmap", () => {
  it("has Monday-first weeks and ends with the week of today", () => {
    // 2026-11-29 is a Sunday, so it is the last cell of the last column.
    const map = buildHeatmap(["2026-11-29", "2026-11-29", "2026-11-23"], "2026-11-29", 4);
    expect(map).toHaveLength(4);
    expect(map.every((week) => week.length === 7)).toBe(true);
    expect(map[3][6]).toMatchObject({ day: "2026-11-29", count: 2, level: 2, future: false });
    expect(map[3][0]).toMatchObject({ day: "2026-11-23", count: 1, level: 1 });
    expect(new Date(`${map[0][0].day}T00:00:00Z`).getUTCDay()).toBe(1);
  });

  it("marks days after today as future", () => {
    const map = buildHeatmap([], "2026-11-25", 2); // Wednesday
    expect(map[1].map((d) => d.future)).toEqual([false, false, false, true, true, true, true]);
  });
});

describe("current week", () => {
  it("returns 7 Monday-Sunday slots with done, today, and future flags", () => {
    // 2026-11-25 is Wednesday (index 2). Monday = 2026-11-23, Sunday = 2026-11-29.
    const week = buildCurrentWeek(["2026-11-23", "2026-11-25"], "2026-11-25");
    expect(week).toHaveLength(7);
    expect(week[0]).toEqual({
      day: "2026-11-23",
      weekdayIndex: 0,
      done: true,
      isToday: false,
      future: false,
    });
    expect(week[2]).toEqual({
      day: "2026-11-25",
      weekdayIndex: 2,
      done: true,
      isToday: true,
      future: false,
    });
    expect(week[6]).toEqual({
      day: "2026-11-29",
      weekdayIndex: 6,
      done: false,
      isToday: false,
      future: true,
    });
  });

  it("counts solves inside the current Monday-Sunday week only", () => {
    const solveDays = [
      "2026-11-22", // previous Sunday
      "2026-11-23", // this Monday
      "2026-11-25", // this Wednesday (2 solves)
      "2026-11-25",
      "2026-11-30", // next Monday
    ];
    expect(countSolvesInCurrentWeek(solveDays, "2026-11-25")).toBe(3);
  });
});

describe("challenge of the day", () => {
  const slugs = ["a", "b", "c", "d", "e"];

  it("is the same for everyone on one day and independent of list order", () => {
    expect(getDailySlug(slugs, "2026-11-29")).toBe(getDailySlug([...slugs].reverse(), "2026-11-29"));
    expect(getDailySlug([], "2026-11-29")).toBeNull();
  });

  it("does not repeat until every challenge had its day", () => {
    const start = dayNumber("2026-11-29");
    const seen = slugs.map((_, i) => getDailySlug(slugs, dayFromNumber(start + i)));
    expect(new Set(seen).size).toBe(slugs.length);
  });
});

describe("rank titles", () => {
  it("rise with the level", () => {
    expect(getRankTitle(1)).toBe("yangi");
    expect(getRankTitle(2)).toBe("yangi");
    expect(getRankTitle(3)).toBe("izquvar");
    expect(getRankTitle(9)).toBe("tahlilchi");
    expect(getRankTitle(10)).toBe("himoyachi");
    expect(getRankTitle(99)).toBe("afsona");
  });
});
