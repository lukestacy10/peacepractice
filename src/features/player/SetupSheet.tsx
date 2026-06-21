import { useState } from "react";
import { motion } from "framer-motion";
import {
  INTENTIONS,
  getIntention,
  SESSION_LENGTHS,
  type IntentionId,
  type SessionLength,
} from "../../data/intentions";
import { useJourney } from "../../state/journey";
import { Button } from "../../components/ui/Button";
import { cn } from "../../lib/cn";
import { calm } from "../../lib/motion";

/** The compact "new sit" picker shown at the top of the player overlay. */
export function SetupSheet({
  defaultIntention,
  defaultLength,
  contextLabel,
  onBegin,
  onCancel,
}: {
  defaultIntention: IntentionId;
  defaultLength: SessionLength;
  contextLabel?: string;
  onBegin: (intention: IntentionId, length: SessionLength) => void;
  onCancel: () => void;
}) {
  const { setPreferredIntention } = useJourney();
  const [intention, setIntention] = useState<IntentionId>(defaultIntention);
  const [length, setLength] = useState<SessionLength>(defaultLength);
  const hue = getIntention(intention).hue;

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col px-6 py-10">
      <div className="flex items-center justify-between">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-ink-soft">
          {contextLabel ? contextLabel : "New sit"}
        </p>
        <button onClick={onCancel} className="link-quiet text-sm text-ink-soft">
          Close
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: calm }}
        className="mt-8"
      >
        <h2 className="font-display text-4xl font-light text-ink">What are you sitting for?</h2>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {INTENTIONS.map((it) => {
            const active = it.id === intention;
            return (
              <button
                key={it.id}
                onClick={() => {
                  setIntention(it.id);
                  setPreferredIntention(it.id);
                }}
                className={cn(
                  "rounded-xl border px-3 py-4 text-left transition-all duration-300 ease-calm",
                  active ? "border-transparent" : "border-ink/15 hover:border-ink/40",
                )}
                style={active ? { background: it.hue } : undefined}
              >
                <span
                  className="font-display text-lg"
                  style={{ color: active ? "#F5F1E8" : "#1F2421" }}
                >
                  {it.name}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-10 font-sans text-sm uppercase tracking-[0.22em] text-ink-soft">
          For how long?
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {SESSION_LENGTHS.map((m) => {
            const active = m === length;
            return (
              <button
                key={m}
                onClick={() => setLength(m)}
                className={cn(
                  "h-14 w-14 rounded-full border font-display text-xl transition-all duration-300 ease-calm",
                  active ? "border-ink bg-ink text-paper" : "border-ink/20 text-ink hover:border-ink/50",
                )}
              >
                {m}
              </button>
            );
          })}
          <span className="self-center pl-1 text-sm text-ink-soft">minutes</span>
        </div>

        <p className="mt-10 max-w-prose leading-relaxed text-ink-soft">
          {getIntention(intention).prompt}
        </p>

        <div className="mt-8">
          <Button size="lg" onClick={() => onBegin(intention, length)} style={{ background: hue, color: "#F5F1E8" }}>
            Begin
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
