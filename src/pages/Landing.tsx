import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { INTENTIONS } from "../data/intentions";
import { practitionersNow } from "../state/community";
import { useJourney } from "../state/journey";
import { ButtonLink } from "../components/ui/Button";
import { HorizonMark } from "../components/ui/HorizonMark";
import { SectionReveal, RevealItem } from "../components/ui/SectionReveal";
import { calm } from "../lib/motion";

export default function Landing() {
  const { onboarded } = useJourney();
  const begin = onboarded ? "/today" : "/onboard";

  return (
    <div>
      <Hero begin={begin} />
      <IntentionList />
      <HowItWorks />
      <ClosingInvitation begin={begin} />
    </div>
  );
}

function Hero({ begin }: { begin: string }) {
  const live = useLivePractitioners();

  return (
    <section className="relative mx-auto max-w-page px-6 pb-20 pt-16 md:pt-24">
      {/* Asymmetric editorial layout: a wide headline column, a narrow aside. */}
      <div className="grid items-end gap-12 md:grid-cols-[1.55fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: calm }}
            className="font-sans text-sm uppercase tracking-[0.32em] text-clay-deep"
          >
            A daily meditation, shared with the world
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: calm, delay: 0.05 }}
            className="font-display mt-6 text-hero font-light text-ink"
          >
            Five minutes
            <br />
            at a time.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: calm, delay: 0.12 }}
            className="mt-7 max-w-prose text-lg leading-relaxed text-ink-soft"
          >
            Sit for five minutes toward twenty in a day. Choose an intention —
            peace, compassion, forgiveness — and let the minutes gather into a
            practice you actually keep. You'll be sitting alongside people in
            every timezone.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: calm, delay: 0.2 }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <ButtonLink to={begin} size="lg">
              Begin a practice
            </ButtonLink>
            <Link to="/about" className="link-quiet text-sm text-ink-soft">
              How it works
            </Link>
          </motion.div>
        </div>

        {/* Aside: the live count, framed by the horizon mark. A real number, calmly. */}
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: calm, delay: 0.25 }}
          className="relative"
        >
          <div className="rounded-3xl border border-ink/10 bg-paper-deep/50 p-8">
            <HorizonMark className="h-10 w-16 text-clay" />
            <p className="mt-6 font-display text-5xl tabular-nums text-ink">
              {live.toLocaleString()}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              people are practicing right now, somewhere in the world. The room
              is never empty.
            </p>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

function IntentionList() {
  return (
    <SectionReveal className="border-t border-ink/10">
      <div className="mx-auto max-w-page px-6 py-20">
        <RevealItem>
          <p className="font-sans text-sm uppercase tracking-[0.28em] text-ink-soft">
            Seven intentions
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-display font-light text-ink">
            Choose what you're sitting for.
          </h2>
        </RevealItem>

        <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {INTENTIONS.map((it, i) => (
            <RevealItem key={it.id}>
              <li className="group grid grid-cols-[auto_1fr] items-baseline gap-x-6 py-5 md:grid-cols-[3rem_14rem_1fr]">
                <span
                  className="font-sans text-sm tabular-nums"
                  style={{ color: it.hue }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-2xl text-ink md:text-3xl">{it.name}</span>
                <span className="col-span-2 mt-1 text-ink-soft md:col-span-1 md:mt-0">
                  {it.meaning}
                </span>
              </li>
            </RevealItem>
          ))}
        </ul>
      </div>
    </SectionReveal>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Pick an intention",
      body: "One word to point the mind at — peace, unity, service. It frames the sit; it doesn't demand anything of you.",
    },
    {
      n: "02",
      title: "Sit for five",
      body: "A breath guide and a quiet timer. Five minutes is the unit. Stack four across a day and you've sat for twenty.",
    },
    {
      n: "03",
      title: "Watch it gather",
      body: "Your minutes, your streak, your days — kept on your device, drawn plainly. Progress you can feel without gamifying it.",
    },
  ];

  return (
    <SectionReveal className="border-t border-ink/10 bg-paper-deep/40">
      <div className="mx-auto max-w-page px-6 py-20">
        <RevealItem>
          <h2 className="font-display max-w-2xl text-display font-light text-ink">
            Built to be kept, not just downloaded.
          </h2>
        </RevealItem>
        <div className="mt-14 grid gap-12 md:grid-cols-3">
          {steps.map((s) => (
            <RevealItem key={s.n}>
              <div>
                <span className="font-display text-4xl text-clay">{s.n}</span>
                <div className="mt-4 h-px w-10 bg-ink/20" />
                <h3 className="font-display mt-5 text-2xl text-ink">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </RevealItem>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

function ClosingInvitation({ begin }: { begin: string }) {
  return (
    <SectionReveal className="border-t border-ink/10">
      <div className="mx-auto max-w-page px-6 py-24 text-center">
        <RevealItem>
          <HorizonMark className="mx-auto h-12 w-20 text-clay" />
        </RevealItem>
        <RevealItem>
          <h2 className="font-display mx-auto mt-8 max-w-3xl text-display font-light text-ink">
            The next five minutes are as good a place to start as any.
          </h2>
        </RevealItem>
        <RevealItem>
          <div className="mt-10">
            <ButtonLink to={begin} size="lg">
              Begin a practice
            </ButtonLink>
          </div>
        </RevealItem>
      </div>
    </SectionReveal>
  );
}

/** Live count that ticks every few seconds, smoothly. */
function useLivePractitioners() {
  const [n, setN] = useState(() => practitionersNow());
  useEffect(() => {
    const id = window.setInterval(() => setN(practitionersNow()), 4000);
    return () => window.clearInterval(id);
  }, []);
  return n;
}
