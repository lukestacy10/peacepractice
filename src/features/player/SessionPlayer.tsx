import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Intention, SessionLength } from "../../data/intentions";
import { useTimer } from "../timer/useTimer";
import { BreathGuide } from "../timer/BreathGuide";
import { playChime, startAmbient } from "../audio/chime";
import { useJourney } from "../../state/journey";
import { Button } from "../../components/ui/Button";
import { calm } from "../../lib/motion";

/**
 * Runs one sitting end to end: a brief settling intro → the breath + timer →
 * a completion screen. Writes the session to the journey (even if ended early,
 * crediting the minutes actually sat).
 *
 * `devSeconds` overrides the duration for verification (e.g. a 10-second run).
 */
export function SessionPlayer({
  intention,
  length,
  ambientDefault = true,
  devSeconds,
  onExit,
  onDone,
}: {
  intention: Intention;
  length: SessionLength;
  ambientDefault?: boolean;
  devSeconds?: number;
  onExit: () => void;
  onDone: () => void;
}) {
  const { recordSession } = useJourney();
  const durationSeconds = devSeconds ?? length * 60;

  const [phase, setPhase] = useState<"settle" | "sitting" | "done">("settle");
  const [ambient, setAmbient] = useState(ambientDefault);
  const stopAmbientRef = useRef<(() => void) | null>(null);
  const recordedRef = useRef(false);
  const startedAtRef = useRef(Date.now());

  const timer = useTimer({
    durationSeconds,
    onComplete: () => {
      playChime();
      finish(durationSeconds, true);
    },
  });

  function finish(elapsedSeconds: number, completed: boolean) {
    if (recordedRef.current) return;
    recordedRef.current = true;
    const minutes = Math.round((elapsedSeconds / 60) * 10) / 10;
    if (minutes >= 0.1) {
      recordSession({
        intention: intention.id,
        minutes,
        startedAt: startedAtRef.current,
        completed,
      });
    }
    stopAmbientRef.current?.();
    stopAmbientRef.current = null;
    setPhase("done");
  }

  // Begin the sit: start ambient (if on) + timer once the intro clears.
  function beginSitting() {
    startedAtRef.current = Date.now();
    if (ambient) stopAmbientRef.current = startAmbient();
    setPhase("sitting");
    timer.start();
  }

  function toggleAmbient() {
    setAmbient((on) => {
      const next = !on;
      if (next && phase === "sitting") stopAmbientRef.current = startAmbient();
      if (!next) {
        stopAmbientRef.current?.();
        stopAmbientRef.current = null;
      }
      return next;
    });
  }

  function endEarly() {
    timer.pause();
    finish(timer.elapsed, false);
  }

  useEffect(() => {
    return () => stopAmbientRef.current?.();
  }, []);

  const mm = String(Math.floor(timer.remaining / 60)).padStart(2, "0");
  const ss = String(timer.remaining % 60).padStart(2, "0");

  return (
    <div
      className="relative min-h-[calc(100vh-5rem)] grid place-items-center px-6 py-12"
      style={{ background: `radial-gradient(120% 90% at 50% 18%, ${intention.hue}1f, transparent 60%)` }}
    >
      <AnimatePresence mode="wait">
        {phase === "settle" && (
          <motion.div
            key="settle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-prose text-center"
          >
            <p className="font-sans text-xs uppercase tracking-[0.32em] text-ink-soft">
              {intention.name} · {length} minutes
            </p>
            <p className="mt-6 font-display text-3xl leading-snug text-ink md:text-4xl">
              {intention.prompt}
            </p>
            <div className="mt-10 flex flex-col items-center gap-4">
              <Button size="lg" onClick={beginSitting}>
                Begin the sit
              </Button>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-soft">
                <input
                  type="checkbox"
                  checked={ambient}
                  onChange={toggleAmbient}
                  className="h-4 w-4 accent-clay"
                />
                Ambient sound
              </label>
              <button onClick={onExit} className="link-quiet mt-2 text-sm text-ink-soft">
                Not now
              </button>
            </div>
          </motion.div>
        )}

        {phase === "sitting" && (
          <motion.div
            key="sitting"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: calm }}
            className="flex flex-col items-center"
          >
            <BreathGuide color={intention.hue} paused={timer.status === "paused"} />

            <div className="mt-10 text-center">
              <div className="font-display text-6xl tabular-nums tracking-tight text-ink">
                {mm}:{ss}
              </div>
              <p className="mt-2 font-sans text-xs uppercase tracking-[0.28em] text-ink-soft">
                {intention.name}
              </p>
            </div>

            <div className="mt-10 flex items-center gap-3">
              {timer.status === "running" ? (
                <Button variant="outline" onClick={timer.pause}>
                  Pause
                </Button>
              ) : (
                <Button variant="outline" onClick={timer.resume}>
                  Resume
                </Button>
              )}
              <Button variant="ghost" onClick={toggleAmbient}>
                {ambient ? "Sound on" : "Sound off"}
              </Button>
              <Button variant="ghost" onClick={endEarly} className="text-ink-soft">
                End
              </Button>
            </div>
          </motion.div>
        )}

        {phase === "done" && (
          <CompletionScreen
            intention={intention}
            onDone={onDone}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function CompletionScreen({
  intention,
  onDone,
}: {
  intention: Intention;
  onDone: () => void;
}) {
  const { todayMinutes, todayGoal, streak } = useJourney();
  const reached = todayMinutes >= todayGoal;

  return (
    <motion.div
      key="done"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: calm }}
      className="max-w-prose text-center"
    >
      <div className="mx-auto mb-8 h-px w-16 bg-ink/20" />
      <p className="font-sans text-xs uppercase tracking-[0.32em] text-ink-soft">
        Session complete
      </p>
      <h2 className="mt-5 font-display text-4xl leading-tight text-ink md:text-5xl">
        {reached
          ? "Twenty minutes, gathered."
          : `${todayMinutes} of ${todayGoal} minutes today.`}
      </h2>
      <p className="mt-5 text-ink-soft">
        {reached
          ? "You reached the full practice today. Carry the quiet with you."
          : "Every five minutes counts toward the day. Come back when you can."}
        {streak > 1 && ` You're on a ${streak}-day streak.`}
      </p>
      <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Button size="lg" onClick={onDone} style={{ background: intention.hue, color: "#F5F1E8" }}>
          See your journey
        </Button>
        <button onClick={onDone} className="link-quiet text-sm text-ink-soft">
          Done
        </button>
      </div>
    </motion.div>
  );
}
