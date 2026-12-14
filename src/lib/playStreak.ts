// Days in a row the player has played, counted on this device. Used by the
// share card. Dates are "yyyy-MM-dd" in the game's day, which rolls over at
// midnight US Eastern.
//
// A day counts when a round was finished on it (recorded below), or when
// that day's Daily or Daily 5x5 was at least started: the Daily's saved game
// is already kept per day, so streaks reach back before this record existed.
// Nothing here needs an account. A signed-in player also has a login streak
// on the server (src/hooks/useLoginStreak.ts); the share card shows whichever
// is longer.
import { readDailyStatus } from "@/components/daily/useDailyStatus";
import { getDailyChallengeDate } from "@/utils/dateUtils";

const KEY = "lexichain-play-days";
// Enough to show any streak a player is likely to reach; keeps the entry small.
const KEEP_DAYS = 400;

function dayBefore(date: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

function readRecordedDays(): Set<string> {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (Array.isArray(saved)) return new Set(saved.filter((d): d is string => typeof d === "string"));
  } catch {
    // Storage blocked or damaged: no recorded days
  }
  return new Set();
}

/** Remember that a round was finished on `today`. */
export function recordPlayDay(today: string = getDailyChallengeDate()): void {
  try {
    const days = readRecordedDays();
    if (days.has(today)) return;
    days.add(today);
    const kept = Array.from(days).sort().slice(-KEEP_DAYS);
    localStorage.setItem(KEY, JSON.stringify(kept));
  } catch {
    // Non-critical: the streak just will not count this day
  }
}

function playedOn(day: string, recorded: Set<string>): boolean {
  if (recorded.has(day)) return true;
  return readDailyStatus("daily", day).state !== "not_started"
    || readDailyStatus("daily_5x5", day).state !== "not_started";
}

/**
 * Length of the run of played days ending today. If today has not been
 * played yet, a run that ended yesterday still counts: it is not broken until
 * the day is over. Zero when neither today nor yesterday was played.
 */
export function currentPlayStreak(today: string = getDailyChallengeDate()): number {
  const recorded = readRecordedDays();
  let day = today;
  if (!playedOn(day, recorded)) day = dayBefore(day);
  let streak = 0;
  while (streak < KEEP_DAYS && playedOn(day, recorded)) {
    streak++;
    day = dayBefore(day);
  }
  return streak;
}
