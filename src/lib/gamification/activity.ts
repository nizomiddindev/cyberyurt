/**
 * Activity heatmap and streaks. Days are counted in Tashkent time (UTC+5, no
 * daylight saving), so "today" means the student's own today.
 */
const TASHKENT_OFFSET_MS = 5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** "2026-11-29" for a moment in time, in Tashkent. */
export function tashkentDay(moment: Date | string | number): string {
  return new Date(new Date(moment).getTime() + TASHKENT_OFFSET_MS).toISOString().slice(0, 10);
}

/** Whole days since 1970-01-01 for a "YYYY-MM-DD" day. */
export function dayNumber(day: string): number {
  return Math.round(Date.parse(`${day}T00:00:00Z`) / DAY_MS);
}

export function dayFromNumber(n: number): string {
  return new Date(n * DAY_MS).toISOString().slice(0, 10);
}

export interface Streak {
  current: number;
  longest: number;
}

/** A streak stays alive if the last active day is today or yesterday. */
export function computeStreak(activeDays: readonly string[], today: string): Streak {
  const days = [...new Set(activeDays)].map(dayNumber).sort((a, b) => a - b);
  if (days.length === 0) return { current: 0, longest: 0 };

  let longest = 1;
  let run = 1;
  for (let i = 1; i < days.length; i++) {
    run = days[i] === days[i - 1] + 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
  }

  const gap = dayNumber(today) - days[days.length - 1];
  return { current: gap === 0 || gap === 1 ? run : 0, longest };
}

export interface HeatmapDay {
  day: string;
  count: number;
  /** 0 = nothing, 1..4 = darker the more was done. */
  level: 0 | 1 | 2 | 3 | 4;
  /** True for days after today (shown empty). */
  future: boolean;
}

function levelFor(count: number): HeatmapDay["level"] {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  return 4;
}

/** Columns of 7 days (Monday first); the last column contains `today`. */
export function buildHeatmap(
  activeDays: readonly string[],
  today: string,
  weeks = 18,
): HeatmapDay[][] {
  const counts = new Map<string, number>();
  for (const day of activeDays) counts.set(day, (counts.get(day) ?? 0) + 1);

  const todayN = dayNumber(today);
  // 1970-01-01 was a Thursday -> Monday-based weekday index:
  const weekday = (((todayN + 3) % 7) + 7) % 7;
  const firstMonday = todayN - weekday - (weeks - 1) * 7;

  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const n = firstMonday + w * 7 + d;
      const day = dayFromNumber(n);
      const count = counts.get(day) ?? 0;
      return { day, count, level: levelFor(count), future: n > todayN };
    }),
  );
}

export interface WeekDayStatus {
  day: string;
  /** 0 = Monday .. 6 = Sunday */
  weekdayIndex: number;
  done: boolean;
  isToday: boolean;
  future: boolean;
}

/** Current Monday-Sunday week containing `today` in Tashkent time. */
export function buildCurrentWeek(
  activeDays: readonly string[],
  today: string,
): WeekDayStatus[] {
  const activeSet = new Set(activeDays);
  const todayN = dayNumber(today);
  const weekday = (((todayN + 3) % 7) + 7) % 7;
  const mondayN = todayN - weekday;

  return Array.from({ length: 7 }, (_, i) => {
    const n = mondayN + i;
    const day = dayFromNumber(n);
    return {
      day,
      weekdayIndex: i,
      done: activeSet.has(day),
      isToday: n === todayN,
      future: n > todayN,
    };
  });
}

/** Count how many solve dates fall inside the current Monday–Sunday week containing `today`. */
export function countSolvesInCurrentWeek(
  solveDays: readonly string[],
  today: string,
): number {
  const todayN = dayNumber(today);
  const weekday = (((todayN + 3) % 7) + 7) % 7;
  const mondayN = todayN - weekday;
  const sundayN = mondayN + 6;

  let count = 0;
  for (const day of solveDays) {
    const n = dayNumber(day);
    if (n >= mondayN && n <= sundayN) count += 1;
  }
  return count;
}
