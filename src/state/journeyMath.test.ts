import { describe, it, expect } from "vitest";
import {
  currentStreak,
  longestStreak,
  minutesOnDay,
  dayKey,
  totals,
  startOfLocalDay,
  type Session,
} from "./journeyMath";

const DAY = 86_400_000;

function session(daysAgo: number, minutes: number, now: number): Session {
  const startedAt = startOfLocalDay(now) - daysAgo * DAY + 9 * 3_600_000; // 9am that day
  return {
    id: `${daysAgo}-${minutes}`,
    intention: "peace",
    minutes,
    startedAt,
    completed: true,
  };
}

describe("daily accumulation", () => {
  it("sums minutes within a calendar day", () => {
    const now = Date.parse("2026-06-20T15:00:00");
    const s = [session(0, 5, now), session(0, 5, now), session(0, 10, now)];
    expect(minutesOnDay(s, dayKey(now))).toBe(20);
  });

  it("keeps separate days apart", () => {
    const now = Date.parse("2026-06-20T15:00:00");
    const s = [session(0, 5, now), session(1, 20, now)];
    expect(minutesOnDay(s, dayKey(now))).toBe(5);
  });
});

describe("currentStreak", () => {
  it("counts consecutive goal-reaching days ending today", () => {
    const now = Date.parse("2026-06-20T15:00:00");
    const s = [session(0, 20, now), session(1, 20, now), session(2, 20, now)];
    expect(currentStreak(s, 20, now)).toBe(3);
  });

  it("stays alive when today is empty but yesterday reached goal", () => {
    const now = Date.parse("2026-06-20T15:00:00");
    const s = [session(1, 20, now), session(2, 20, now)];
    expect(currentStreak(s, 20, now)).toBe(2);
  });

  it("is zero when neither today nor yesterday reached goal", () => {
    const now = Date.parse("2026-06-20T15:00:00");
    const s = [session(3, 20, now)];
    expect(currentStreak(s, 20, now)).toBe(0);
  });

  it("breaks on a missed day", () => {
    const now = Date.parse("2026-06-20T15:00:00");
    const s = [session(0, 20, now), session(1, 20, now), session(3, 20, now)];
    expect(currentStreak(s, 20, now)).toBe(2);
  });

  it("does not count a day below goal", () => {
    const now = Date.parse("2026-06-20T15:00:00");
    const s = [session(0, 15, now), session(1, 20, now)];
    // today is 15 (<20) so anchor falls to yesterday = 1
    expect(currentStreak(s, 20, now)).toBe(1);
  });
});

describe("longestStreak", () => {
  it("finds the best historical run", () => {
    const now = Date.parse("2026-06-20T15:00:00");
    const s = [
      session(10, 20, now),
      session(9, 20, now),
      session(8, 20, now),
      // gap
      session(2, 20, now),
      session(1, 20, now),
    ];
    expect(longestStreak(s, 20)).toBe(3);
  });
});

describe("totals", () => {
  it("aggregates minutes, sessions, intentions, and days", () => {
    const now = Date.parse("2026-06-20T15:00:00");
    const s: Session[] = [
      { ...session(0, 5, now), intention: "peace" },
      { ...session(0, 10, now), intention: "love" },
      { ...session(1, 5, now), intention: "peace" },
    ];
    const t = totals(s);
    expect(t.totalMinutes).toBe(20);
    expect(t.totalSessions).toBe(3);
    expect(t.byIntention.peace).toBe(10);
    expect(t.byIntention.love).toBe(10);
    expect(t.daysPracticed).toBe(2);
  });
});
