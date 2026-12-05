import { connection } from "next/server";
import { tashkentDay } from "@/lib/gamification/activity";
import { formatMessage, getMessages, type Messages } from "@/locales";

/** Today in Tashkent ("2026-11-29"). Waits for the request, so it is never prerendered. */
export async function getToday(): Promise<string> {
  await connection();
  return tashkentDay(Date.now());
}

/** "2026-11-29" -> "29-noyabr" (English: "29 November") */
export function formatDay(day: string, messages: Messages = getMessages()): string {
  const [, month, date] = day.split("-").map(Number);
  return formatMessage(messages.dates.dayFormat, { d: date, m: messages.dates.months[month - 1] });
}

/** "2026-11-29" -> "2026-yil 29-noyabr" (English: "29 November 2026") */
export function formatDayWithYear(day: string, messages: Messages = getMessages()): string {
  const [year, month, date] = day.split("-").map(Number);
  return formatMessage(messages.dates.dayYearFormat, {
    y: year,
    d: date,
    m: messages.dates.months[month - 1],
  });
}
