import { useCallback, useEffect, useRef, useState } from "react";

export type TimerStatus = "idle" | "running" | "paused" | "done";

interface UseTimerOptions {
  durationSeconds: number;
  onComplete?: () => void;
}

interface UseTimerResult {
  status: TimerStatus;
  /** Whole seconds remaining. */
  remaining: number;
  /** Seconds elapsed (fractional), useful for progress. */
  elapsed: number;
  progress: number; // 0..1
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
}

/**
 * A countdown that stays accurate by comparing wall-clock timestamps instead of
 * accumulating setInterval ticks (which drift, especially in background tabs).
 */
export function useTimer({ durationSeconds, onComplete }: UseTimerOptions): UseTimerResult {
  const [status, setStatus] = useState<TimerStatus>("idle");
  const [elapsed, setElapsed] = useState(0);

  const startedAtRef = useRef<number | null>(null); // wall clock when (re)started
  const accumulatedRef = useRef(0); // elapsed banked before the last pause
  const rafRef = useRef<number | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const tick = useCallback(() => {
    if (startedAtRef.current == null) return;
    const live = (performance.now() - startedAtRef.current) / 1000;
    const total = accumulatedRef.current + live;

    if (total >= durationSeconds) {
      setElapsed(durationSeconds);
      setStatus("done");
      startedAtRef.current = null;
      accumulatedRef.current = durationSeconds;
      onCompleteRef.current?.();
      return;
    }
    setElapsed(total);
    rafRef.current = requestAnimationFrame(tick);
  }, [durationSeconds]);

  const start = useCallback(() => {
    accumulatedRef.current = 0;
    startedAtRef.current = performance.now();
    setElapsed(0);
    setStatus("running");
    rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  const pause = useCallback(() => {
    if (status !== "running" || startedAtRef.current == null) return;
    accumulatedRef.current += (performance.now() - startedAtRef.current) / 1000;
    startedAtRef.current = null;
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    setStatus("paused");
  }, [status]);

  const resume = useCallback(() => {
    if (status !== "paused") return;
    startedAtRef.current = performance.now();
    setStatus("running");
    rafRef.current = requestAnimationFrame(tick);
  }, [status, tick]);

  const reset = useCallback(() => {
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    startedAtRef.current = null;
    accumulatedRef.current = 0;
    setElapsed(0);
    setStatus("idle");
  }, []);

  // Clean up the animation frame on unmount.
  useEffect(() => {
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const remaining = Math.max(0, Math.ceil(durationSeconds - elapsed));
  const progress = durationSeconds > 0 ? Math.min(1, elapsed / durationSeconds) : 0;

  return { status, remaining, elapsed, progress, start, pause, resume, reset };
}
