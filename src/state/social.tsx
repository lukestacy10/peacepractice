import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CIRCLES,
  CIRCLES_BY_ID,
  PEOPLE,
  PEOPLE_BY_ID,
  type Person,
} from "../data/social";
import type { IntentionId } from "../data/intentions";
import { INTENTIONS } from "../data/intentions";

const STORAGE_KEY = "peacepractice.social.v1";

interface PersistedSocial {
  joinedCommunities: string[];
  joinedCircles: string[];
  friends: string[]; // person ids
}

const EMPTY: PersistedSocial = {
  // Start with a couple of memberships so the app feels inhabited, not empty.
  joinedCommunities: ["c-still-together"],
  joinedCircles: ["cir-morning-stillness"],
  friends: ["p-amara", "p-yuki"],
};

/** Derived, stable-per-day "today" activity for a simulated person. */
export interface PersonActivity {
  streak: number;
  minutesToday: number;
  intention: IntentionId;
  sittingNow: boolean;
  lastSatLabel: string;
}

interface SocialContextValue {
  joinedCommunities: Set<string>;
  joinedCircles: Set<string>;
  friends: Person[];
  suggestedFriends: Person[];
  // membership actions
  toggleCommunity: (id: string) => void;
  toggleCircle: (id: string) => void;
  addFriend: (id: string) => void;
  removeFriend: (id: string) => void;
  // derived numbers
  communityMembers: (id: string, base: number) => number;
  circleMembers: (id: string, base: number) => number;
  circleSittingNow: (id: string) => number;
  personActivity: (id: string) => PersonActivity;
  nextCircle: () => { id: string; minutesUntil: number } | null;
}

const SocialContext = createContext<SocialContextValue | null>(null);

function load(): PersistedSocial {
  if (typeof localStorage === "undefined") return EMPTY;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    return { ...EMPTY, ...(JSON.parse(raw) as Partial<PersistedSocial>) };
  } catch {
    return EMPTY;
  }
}

export function SocialProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedSocial>(load);
  // A slow tick so "sitting now" / countdowns feel live without thrashing.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 5000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);

  const toggleIn = useCallback((key: keyof PersistedSocial, id: string) => {
    setState((prev) => {
      const list = prev[key] as string[];
      const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
      return { ...prev, [key]: next };
    });
  }, []);

  const value = useMemo<SocialContextValue>(() => {
    const joinedCommunities = new Set(state.joinedCommunities);
    const joinedCircles = new Set(state.joinedCircles);
    const friendSet = new Set(state.friends);

    const friends = PEOPLE.filter((p) => friendSet.has(p.id));
    const suggestedFriends = PEOPLE.filter((p) => !friendSet.has(p.id));

    const personActivity = (id: string): PersonActivity => {
      const seed = hash(strHash(id) + dayNumber(now));
      const streak = 1 + (seed % 40);
      const minutesToday = [0, 5, 5, 10, 15, 20][seed % 6];
      const intention = INTENTIONS[seed % INTENTIONS.length].id;
      // "Sitting now" is a small, time-stable chance that flips through the day.
      const sittingNow = hash(seed + Math.floor(now / 90000)) % 7 === 0;
      const minsAgo = (hash(seed + 11) % 180) + 1;
      const lastSatLabel = sittingNow
        ? "sitting now"
        : minsAgo < 60
          ? `${minsAgo}m ago`
          : `${Math.floor(minsAgo / 60)}h ago`;
      return { streak, minutesToday, intention, sittingNow, lastSatLabel };
    };

    return {
      joinedCommunities,
      joinedCircles,
      friends,
      suggestedFriends,
      toggleCommunity: (id) => toggleIn("joinedCommunities", id),
      toggleCircle: (id) => toggleIn("joinedCircles", id),
      addFriend: (id) => setState((p) => ({ ...p, friends: [...new Set([...p.friends, id])] })),
      removeFriend: (id) =>
        setState((p) => ({ ...p, friends: p.friends.filter((x) => x !== id) })),

      communityMembers: (id, base) => base + (joinedCommunities.has(id) ? 1 : 0),
      circleMembers: (id, base) => base + (joinedCircles.has(id) ? 1 : 0),

      circleSittingNow: (id) => {
        const circle = CIRCLES_BY_ID[id];
        if (!circle) return 0;
        const hour = new Date(now).getHours() + new Date(now).getMinutes() / 60;
        // Peak right at the circle's hour, tapering over ~90 minutes.
        const closeness = Math.exp(-Math.pow(hour - circle.hour, 2) / 1.1);
        const base = Math.round(circle.baseMembers * 0.22 * closeness);
        const jitter = hash(strHash(id) + Math.floor(now / 30000)) % 7;
        return Math.max(closeness > 0.15 ? 3 : 0, base + jitter);
      },

      personActivity,

      nextCircle: () => {
        // Among joined circles, find the next one to start today/tomorrow.
        const d = new Date(now);
        const nowMin = d.getHours() * 60 + d.getMinutes();
        let best: { id: string; minutesUntil: number } | null = null;
        for (const c of CIRCLES) {
          if (!joinedCircles.has(c.id)) continue;
          let until = c.hour * 60 - nowMin;
          if (until < 0) until += 24 * 60; // tomorrow
          if (!best || until < best.minutesUntil) best = { id: c.id, minutesUntil: until };
        }
        return best;
      },
    };
  }, [state, now, toggleIn]);

  return <SocialContext.Provider value={value}>{children}</SocialContext.Provider>;
}

export function useSocial(): SocialContextValue {
  const ctx = useContext(SocialContext);
  if (!ctx) throw new Error("useSocial must be used within <SocialProvider>");
  return ctx;
}

export { PEOPLE_BY_ID };

// ── deterministic helpers ───────────────────────────────────────────────────
function hash(n: number): number {
  let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return x >>> 0;
}
function strHash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function dayNumber(ms: number): number {
  return Math.floor(ms / 86_400_000);
}
