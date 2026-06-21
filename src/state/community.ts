import { INTENTIONS, type IntentionId } from "../data/intentions";

/**
 * A simulated-but-believable global community. No server: the "now" count and
 * the activity feed are deterministic functions of the clock, so they're smooth
 * and reproducible (no random flicker between renders).
 *
 * The shape of the day: a slow sine wave with two gentle peaks (morning and
 * evening sits), plus tiny deterministic jitter so the number breathes.
 */

const BASE = 1840; // floor of people practicing worldwide at any moment
const SWING = 1260; // amplitude across the day

/** People practicing "right now", as a function of time of day. */
export function practitionersNow(now: number = Date.now()): number {
  const d = new Date(now);
  const hour = d.getHours() + d.getMinutes() / 60;

  // Two daily peaks: ~7:30 and ~20:30 local.
  const morning = Math.exp(-Math.pow(hour - 7.5, 2) / 6);
  const evening = Math.exp(-Math.pow(hour - 20.5, 2) / 8);
  const shape = Math.max(morning, evening * 0.95);

  // Minute-scale breathing so the figure isn't static.
  const minuteWave = Math.sin((now / 60000) * 0.7) * 18;

  return Math.round(BASE + SWING * shape + minuteWave);
}

/** Collective minutes sat across the community so far today (rolls up over the day). */
export function collectiveMinutesToday(now: number = Date.now()): number {
  const d = new Date(now);
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const minutesElapsed = (d.getTime() - start.getTime()) / 60000;
  // Average concurrent practitioners so far × a participation factor.
  const avg = (practitionersNow(now) + BASE) / 2;
  return Math.round((avg * minutesElapsed) / 42);
}

export interface FeedItem {
  id: string;
  place: string;
  intention: IntentionId;
  secondsAgo: number;
}

// A spread of places across timezones — keeps the feed feeling planetary.
const PLACES = [
  "Lisbon", "Nairobi", "Kyoto", "Montevideo", "Reykjavík", "Chennai",
  "Medellín", "Cape Town", "Hanoi", "Tbilisi", "Oaxaca", "Helsinki",
  "Marrakesh", "Christchurch", "Bogotá", "Kraków", "Bali", "Busan",
  "Valparaíso", "Tallinn", "Accra", "Cusco", "Galway", "Chiang Mai",
];

/**
 * A deterministic recent-activity feed. `seed` advances roughly once per second
 * (caller passes a ticking value); items shift down and a fresh one appears on top.
 */
export function activityFeed(seed: number, count = 7): FeedItem[] {
  const items: FeedItem[] = [];
  for (let i = 0; i < count; i++) {
    const n = seed - i;
    const place = PLACES[mod(hash(n), PLACES.length)];
    const intention = INTENTIONS[mod(hash(n * 7 + 3), INTENTIONS.length)].id;
    items.push({
      id: `feed-${n}`,
      place,
      intention,
      secondsAgo: i * 4 + (mod(hash(n * 13), 4)),
    });
  }
  return items;
}

// ── deterministic helpers ───────────────────────────────────────────────────
function hash(n: number): number {
  let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return x >>> 0;
}

function mod(a: number, m: number): number {
  return ((a % m) + m) % m;
}
