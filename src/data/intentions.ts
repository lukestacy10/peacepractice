/**
 * The seven intentions. Each owns a muted, earthy hue (see tailwind `intent.*`)
 * and a short guiding line shown on the player screen. Order is intentional:
 * it moves from the outward (Peace) toward the active (Service).
 */
export interface Intention {
  id: IntentionId;
  name: string;
  hue: string; // hex, mirrors tailwind intent.* — kept here for inline SVG/styles
  meaning: string; // one line, shown on the landing list and picker
  prompt: string; // a soft guiding thought for the session itself
}

export type IntentionId =
  | "peace"
  | "nonviolence"
  | "forgiveness"
  | "compassion"
  | "love"
  | "unity"
  | "service";

export const INTENTIONS: Intention[] = [
  {
    id: "peace",
    name: "Peace",
    hue: "#6E8B7B",
    meaning: "A settling of the noise, inward and outward.",
    prompt: "Let the next breath be slower than the last. There is nowhere else to be.",
  },
  {
    id: "nonviolence",
    name: "Non-Violence",
    hue: "#7C7FA3",
    meaning: "To meet what arises without force — even your own mind.",
    prompt: "Notice any harshness toward yourself, and set it down. You are allowed to rest.",
  },
  {
    id: "forgiveness",
    name: "Forgiveness",
    hue: "#C08A57",
    meaning: "Loosening the grip of what was, so today can breathe.",
    prompt: "Bring one weight to mind. You do not have to fix it. Just let it be lighter.",
  },
  {
    id: "compassion",
    name: "Compassion",
    hue: "#C56B4A",
    meaning: "A warmth turned toward suffering — yours and theirs alike.",
    prompt: "Picture someone having a hard day. Quietly wish them ease.",
  },
  {
    id: "love",
    name: "Love",
    hue: "#B05766",
    meaning: "The plain, steady fact of caring, without needing a reason.",
    prompt: "Rest your attention on someone you love. Let the feeling widen on the exhale.",
  },
  {
    id: "unity",
    name: "Unity",
    hue: "#5E7C8B",
    meaning: "The sense that no one is sitting entirely alone.",
    prompt: "Thousands are breathing with you right now, in every timezone. Join them.",
  },
  {
    id: "service",
    name: "Service",
    hue: "#8A8A5C",
    meaning: "Carrying the stillness outward into the day's small acts.",
    prompt: "Choose one kind thing you will do when you rise. Hold it gently until then.",
  },
];

export const INTENTIONS_BY_ID: Record<IntentionId, Intention> = Object.fromEntries(
  INTENTIONS.map((i) => [i.id, i]),
) as Record<IntentionId, Intention>;

export function getIntention(id: IntentionId): Intention {
  return INTENTIONS_BY_ID[id];
}

/** Session lengths offered, in minutes. Five is the unit; twenty is the day. */
export const SESSION_LENGTHS = [5, 10, 15, 20] as const;
export type SessionLength = (typeof SESSION_LENGTHS)[number];

/** The daily goal, in minutes. */
export const DAILY_GOAL_MINUTES = 20;
