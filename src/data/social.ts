import type { IntentionId } from "./intentions";

/**
 * Seed catalog for the social layer — people, communities, and circles.
 * Everything is local and simulated; membership lives in localStorage and the
 * "live" numbers are derived deterministically from the clock (see state/social).
 */

export interface Person {
  id: string;
  name: string;
  place: string;
  hue: string; // avatar tint
}

export interface Community {
  id: string;
  name: string;
  blurb: string;
  theme: IntentionId | "general";
  baseMembers: number; // simulated size before you join
}

export interface Circle {
  id: string;
  name: string;
  blurb: string;
  cadence: string; // human label, e.g. "Daily · 7:00am"
  hour: number; // local hour the circle sits (0–23)
  intention: IntentionId;
  hostId: string;
  baseMembers: number;
}

// A small pool of simulated practitioners. Hues are drawn from the earthy set.
export const PEOPLE: Person[] = [
  { id: "p-amara", name: "Amara", place: "Nairobi", hue: "#6E8B7B" },
  { id: "p-tomas", name: "Tomás", place: "Montevideo", hue: "#C08A57" },
  { id: "p-yuki", name: "Yuki", place: "Kyoto", hue: "#7C7FA3" },
  { id: "p-ingrid", name: "Ingrid", place: "Reykjavík", hue: "#5E7C8B" },
  { id: "p-rumi", name: "Rumi", place: "Chiang Mai", hue: "#B05766" },
  { id: "p-soren", name: "Søren", place: "Helsinki", hue: "#8A8A5C" },
  { id: "p-lucia", name: "Lucía", place: "Medellín", hue: "#C56B4A" },
  { id: "p-kwame", name: "Kwame", place: "Accra", hue: "#6E8B7B" },
  { id: "p-mira", name: "Mira", place: "Tbilisi", hue: "#7C7FA3" },
  { id: "p-noa", name: "Noa", place: "Tel Aviv", hue: "#C08A57" },
  { id: "p-elif", name: "Elif", place: "Marrakesh", hue: "#B05766" },
  { id: "p-dao", name: "Dao", place: "Hanoi", hue: "#5E7C8B" },
  { id: "p-hana", name: "Hana", place: "Busan", hue: "#8A8A5C" },
  { id: "p-mateo", name: "Mateo", place: "Cusco", hue: "#C56B4A" },
];

export const PEOPLE_BY_ID: Record<string, Person> = Object.fromEntries(
  PEOPLE.map((p) => [p.id, p]),
);

export const COMMUNITIES: Community[] = [
  {
    id: "c-compassion",
    name: "The Compassion Collective",
    blurb: "Sitting for the ache of the world, and meeting it with warmth.",
    theme: "compassion",
    baseMembers: 4820,
  },
  {
    id: "c-nightowls",
    name: "Night Owls",
    blurb: "For people whose stillness comes after dark. Late sits, quiet company.",
    theme: "peace",
    baseMembers: 2630,
  },
  {
    id: "c-firstlight",
    name: "First Light",
    blurb: "Dawn practitioners across the timezones. We hand the sunrise to each other.",
    theme: "unity",
    baseMembers: 3910,
  },
  {
    id: "c-letting-go",
    name: "Letting Go",
    blurb: "A room for forgiveness — of others, and the harder work of ourselves.",
    theme: "forgiveness",
    baseMembers: 1740,
  },
  {
    id: "c-in-service",
    name: "In Service",
    blurb: "Carrying the quiet outward. Sit, then go do one kind thing.",
    theme: "service",
    baseMembers: 2180,
  },
  {
    id: "c-still-together",
    name: "Still, Together",
    blurb: "No theme, no agenda. Just people who'd rather not sit alone.",
    theme: "general",
    baseMembers: 6450,
  },
];

export const CIRCLES: Circle[] = [
  {
    id: "cir-morning-stillness",
    name: "Morning Stillness",
    blurb: "A gentle group sit to open the day. Five minutes, then the world.",
    cadence: "Daily · 7:00am",
    hour: 7,
    intention: "peace",
    hostId: "p-amara",
    baseMembers: 312,
  },
  {
    id: "cir-midday-reset",
    name: "Midday Reset",
    blurb: "A breath in the middle of everything. Step out, sit, step back in.",
    cadence: "Weekdays · 12:30pm",
    hour: 12,
    intention: "nonviolence",
    hostId: "p-tomas",
    baseMembers: 198,
  },
  {
    id: "cir-evening-unwind",
    name: "Evening Unwind",
    blurb: "Setting the day down on purpose, together, before night.",
    cadence: "Daily · 8:30pm",
    hour: 20,
    intention: "forgiveness",
    hostId: "p-yuki",
    baseMembers: 405,
  },
  {
    id: "cir-loving-kindness",
    name: "Loving-Kindness Hour",
    blurb: "A circle that sits with someone in mind. We widen the warmth together.",
    cadence: "Sundays · 6:00pm",
    hour: 18,
    intention: "love",
    hostId: "p-rumi",
    baseMembers: 256,
  },
  {
    id: "cir-one-world",
    name: "One World Sit",
    blurb: "Every continent, one shared five minutes. The room is never empty.",
    cadence: "Daily · 9:00am",
    hour: 9,
    intention: "unity",
    hostId: "p-kwame",
    baseMembers: 521,
  },
];

export const CIRCLES_BY_ID: Record<string, Circle> = Object.fromEntries(
  CIRCLES.map((c) => [c.id, c]),
);

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const second = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + second).toUpperCase();
}
