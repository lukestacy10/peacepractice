import type { IntentionId } from "../data/intentions";

/** A single completed (or partially completed) sitting. */
export interface Session {
  id: string;
  intention: IntentionId;
  minutes: number; // minutes actually sat (rounded to nearest 0.1)
  startedAt: number; // epoch ms
  completed: boolean; // ran the full chosen length
}

/** Local calendar day key, e.g. "2026-06-20". Uses the device's local date. */
export function dayKey(epochMs: number): string {
  const d = new Date(epochMs);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Total minutes sat on a given day. */
export function minutesOnDay(sessions: Session[], key: string): number {
  return round1(
    sessions.filter((s) => dayKey(s.startedAt) === key).reduce((sum, s) => sum + s.minutes, 0),
  );
}

/** Map of dayKey -> total minutes, for the heatmap. */
export function minutesByDay(sessions: Session[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const s of sessions) {
    const k = dayKey(s.startedAt);
    out[k] = round1((out[k] ?? 0) + s.minutes);
  }
  return out;
}

/**
 * Streak = consecutive calendar days (ending today or yesterday) that each
 * reached `goalMinutes`. We allow the streak to still be "alive" if today has
 * no qualifying minutes yet but yesterday did — you have until midnight.
 */
export function currentStreak(
  sessions: Session[],
  goalMinutes: number,
  now: number = Date.now(),
): number {
  const byDay = minutesByDay(sessions);
  const reached = (key: string) => (byDay[key] ?? 0) >= goalMinutes;

  let streak = 0;
  // Anchor: if today qualifies start there, else start counting from yesterday.
  let cursor = startOfLocalDay(now);
  if (!reached(dayKey(cursor))) {
    cursor -= DAY_MS;
    if (!reached(dayKey(cursor))) return 0;
  }
  while (reached(dayKey(cursor))) {
    streak += 1;
    cursor -= DAY_MS;
  }
  return streak;
}

/** Longest run of consecutive goal-reaching days anywhere in history. */
export function longestStreak(sessions: Session[], goalMinutes: number): number {
  const byDay = minutesByDay(sessions);
  const days = Object.keys(byDay)
    .filter((k) => byDay[k] >= goalMinutes)
    .sort();
  if (days.length === 0) return 0;

  let best = 1;
  let run = 1;
  for (let i = 1; i < days.length; i++) {
    const prev = startOfLocalDay(Date.parse(days[i - 1] + "T00:00:00"));
    const cur = startOfLocalDay(Date.parse(days[i] + "T00:00:00"));
    if (cur - prev === DAY_MS) {
      run += 1;
      best = Math.max(best, run);
    } else {
      run = 1;
    }
  }
  return best;
}

export interface JourneyTotals {
  totalMinutes: number;
  totalSessions: number;
  byIntention: Record<IntentionId, number>; // minutes per intention
  daysPracticed: number;
}

export function totals(sessions: Session[]): JourneyTotals {
  const byIntention = {} as Record<IntentionId, number>;
  let totalMinutes = 0;
  for (const s of sessions) {
    totalMinutes += s.minutes;
    byIntention[s.intention] = round1((byIntention[s.intention] ?? 0) + s.minutes);
  }
  return {
    totalMinutes: round1(totalMinutes),
    totalSessions: sessions.length,
    byIntention,
    daysPracticed: Object.keys(minutesByDay(sessions)).length,
  };
}

// ── helpers ───────────────────────────────────────────────────────────────
const DAY_MS = 86_400_000;

export function startOfLocalDay(epochMs: number): number {
  const d = new Date(epochMs);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}
