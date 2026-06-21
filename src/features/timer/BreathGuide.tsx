import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { prefersReducedMotion } from "../../lib/motion";

/**
 * The breath guide: a soft form that expands on the inhale, holds, and contracts
 * on the exhale, on a 4-4-6-2 cadence (inhale-hold-exhale-rest = 16s). It is the
 * ONLY continuous animation in the product. No glow rings, no particles.
 *
 * When the user prefers reduced motion, the form holds still and we only swap
 * the phase label, so guidance still works without movement.
 */

const PHASES = [
  { label: "Breathe in", seconds: 4, scale: 1 },
  { label: "Hold", seconds: 4, scale: 1 },
  { label: "Breathe out", seconds: 6, scale: 0.82 },
  { label: "Rest", seconds: 2, scale: 0.82 },
] as const;

const CYCLE = PHASES.reduce((s, p) => s + p.seconds, 0);

export function BreathGuide({ color, paused }: { color: string; paused: boolean }) {
  const reduced = useMemo(prefersReducedMotion, []);
  const [phaseIdx, setPhaseIdx] = useState(0);

  // Drive the phase label off a single interval; the scale is animated by Framer.
  useEffect(() => {
    if (paused) return;
    let cancelled = false;
    let timeout: number;

    const run = (idx: number) => {
      if (cancelled) return;
      setPhaseIdx(idx);
      timeout = window.setTimeout(() => run((idx + 1) % PHASES.length), PHASES[idx].seconds * 1000);
    };
    run(phaseIdx);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
    // We intentionally restart the cadence when pause toggles.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused]);

  const phase = PHASES[phaseIdx];

  // A single keyframe loop drives the scale; durations match the cadence.
  const scaleKeyframes = reduced ? [0.92] : [0.82, 1, 1, 0.82, 0.82];
  const times = reduced ? [0] : [0, 4 / CYCLE, 8 / CYCLE, 14 / CYCLE, 1];

  return (
    <div className="relative grid place-items-center" style={{ width: 320, height: 320 }}>
      {/* faint static halo — a ring, drawn once, no pulse */}
      <div
        className="absolute rounded-full border"
        style={{ width: 300, height: 300, borderColor: `${color}33` }}
      />
      <motion.div
        className="rounded-full"
        style={{
          width: 240,
          height: 240,
          background: `radial-gradient(circle at 50% 42%, ${color}E6, ${color}99)`,
        }}
        animate={paused ? { scale: 0.9 } : { scale: scaleKeyframes }}
        transition={
          paused
            ? { duration: 0.6 }
            : { duration: CYCLE, times, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <div className="absolute text-paper">
        <span className="font-sans text-base tracking-[0.18em] uppercase">
          {paused ? "Paused" : phase.label}
        </span>
      </div>
    </div>
  );
}
