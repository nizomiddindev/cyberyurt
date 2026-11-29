import { connection } from "next/server";
import { tashkentDay } from "@/lib/gamification/activity";
import { getMessages } from "@/locales";

/** Today in Tashkent ("2026-11-29"). Waits for the request, so it is never prerendered. */
export async function getToday(): Promise<string> {
  await connection();
  return tashkentDay(Date.now());
}

/** "2026-11-29" -> "29-noyabr" */
export function formatDay(day: string): string {
  const [, month, date] = day.split("-").map(Number);
  return `${date}-${getMessages().dates.months[month - 1]}`;
}

/** "2026-11-29" -> "2026-yil 29-noyabr" */
export function formatDayWithYear(day: string): string {
  return `${day.slice(0, 4)}-yil ${formatDay(day)}`;
}
