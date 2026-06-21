import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { INTENTIONS, type IntentionId } from "../data/intentions";
import { useJourney } from "../state/journey";
import { usePlayer } from "../state/player";
import { Button } from "../components/ui/Button";
import { HorizonMark } from "../components/ui/HorizonMark";
import { cn } from "../lib/cn";
import { calm } from "../lib/motion";

export default function Onboard() {
  const navigate = useNavigate();
  const { completeOnboarding, onboarded, name: existingName } = useJourney();
  const { startSit } = usePlayer();
  const [name, setName] = useState(existingName ?? "");
  const [intention, setIntention] = useState<IntentionId>("peace");

  function submit() {
    completeOnboarding(name, intention);
    navigate("/today");
    startSit({ intention });
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: calm }}
      >
        <HorizonMark className="h-10 w-16 text-clay" />
        <h1 className="font-display mt-6 text-display font-light text-ink">
          {onboarded ? "Welcome back." : "Let's begin gently."}
        </h1>
        <p className="mt-4 max-w-prose leading-relaxed text-ink-soft">
          Two small things, then you sit. Nothing here leaves your device — no
          account, no email.
        </p>
      </motion.div>

      <div className="mt-12 space-y-12">
        <div>
          <label htmlFor="name" className="font-sans text-sm uppercase tracking-[0.22em] text-ink-soft">
            What should we call you?
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name, or a single word"
            className="mt-4 w-full border-b border-ink/25 bg-transparent pb-3 font-display text-3xl text-ink outline-none placeholder:text-ink-faint focus:border-clay"
          />
        </div>

        <div>
          <p className="font-sans text-sm uppercase tracking-[0.22em] text-ink-soft">
            What will you sit for, to start?
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {INTENTIONS.map((it) => {
              const active = it.id === intention;
              return (
                <button
                  key={it.id}
                  onClick={() => setIntention(it.id)}
                  className={cn(
                    "rounded-xl border p-4 text-left transition-all duration-300 ease-calm",
                    active
                      ? "border-transparent text-paper"
                      : "border-ink/15 text-ink hover:border-ink/40",
                  )}
                  style={active ? { background: it.hue } : undefined}
                >
                  <span className="font-display text-lg">{it.name}</span>
                  <span
                    className={cn(
                      "mt-1 block text-xs leading-snug",
                      active ? "text-paper/85" : "text-ink-soft",
                    )}
                  >
                    {it.meaning}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-5 pt-2">
          <Button size="lg" onClick={submit}>
            Begin my first sit
          </Button>
          <button
            onClick={() => {
              completeOnboarding(name, intention);
              navigate("/today");
            }}
            className="link-quiet text-sm text-ink-soft"
          >
            Just look around first
          </button>
        </div>
      </div>
    </div>
  );
}
