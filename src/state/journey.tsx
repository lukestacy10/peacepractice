import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { IntentionId } from "../data/intentions";
import { DAILY_GOAL_MINUTES } from "../data/intentions";
import {
  currentStreak,
  longestStreak,
  minutesOnDay,
  dayKey,
  totals,
  type Session,
  type JourneyTotals,
} from "./journeyMath";

const STORAGE_KEY = "peacepractice.journey.v1";

interface PersistedState {
  name: string | null;
  onboarded: boolean;
  preferredIntention: IntentionId;
  sessions: Session[];
}

const EMPTY: PersistedState = {
  name: null,
  onboarded: false,
  preferredIntention: "peace",
  sessions: [],
};

interface JourneyContextValue extends PersistedState {
  // derived
  todayMinutes: number;
  todayGoal: number;
  streak: number;
  longest: number;
  stats: JourneyTotals;
  // actions
  recordSession: (s: Omit<Session, "id">) => void;
  completeOnboarding: (name: string, intention: IntentionId) => void;
  setPreferredIntention: (id: IntentionId) => void;
  reset: () => void;
}

const JourneyContext = createContext<JourneyContextValue | null>(null);

function load(): PersistedState {
  if (typeof localStorage === "undefined") return EMPTY;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return { ...EMPTY, ...parsed, sessions: parsed.sessions ?? [] };
  } catch {
    return EMPTY;
  }
}

export function JourneyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage full or unavailable — practice still works in-memory */
    }
  }, [state]);

  const recordSession = useCallback((s: Omit<Session, "id">) => {
    const session: Session = { ...s, id: crypto.randomUUID() };
    setState((prev) => ({ ...prev, sessions: [...prev.sessions, session] }));
  }, []);

  const completeOnboarding = useCallback((name: string, intention: IntentionId) => {
    setState((prev) => ({
      ...prev,
      name: name.trim() || null,
      onboarded: true,
      preferredIntention: intention,
    }));
  }, []);

  const setPreferredIntention = useCallback((id: IntentionId) => {
    setState((prev) => ({ ...prev, preferredIntention: id }));
  }, []);

  const reset = useCallback(() => setState(EMPTY), []);

  const value = useMemo<JourneyContextValue>(() => {
    const now = Date.now();
    return {
      ...state,
      todayMinutes: minutesOnDay(state.sessions, dayKey(now)),
      todayGoal: DAILY_GOAL_MINUTES,
      streak: currentStreak(state.sessions, DAILY_GOAL_MINUTES, now),
      longest: longestStreak(state.sessions, DAILY_GOAL_MINUTES),
      stats: totals(state.sessions),
      recordSession,
      completeOnboarding,
      setPreferredIntention,
      reset,
    };
  }, [state, recordSession, completeOnboarding, setPreferredIntention, reset]);

  return <JourneyContext.Provider value={value}>{children}</JourneyContext.Provider>;
}

export function useJourney(): JourneyContextValue {
  const ctx = useContext(JourneyContext);
  if (!ctx) throw new Error("useJourney must be used within <JourneyProvider>");
  return ctx;
}
