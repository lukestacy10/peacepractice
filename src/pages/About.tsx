import { motion } from "framer-motion";
import { ButtonLink } from "../components/ui/Button";
import { HorizonMark } from "../components/ui/HorizonMark";
import { SectionReveal, RevealItem } from "../components/ui/SectionReveal";
import { calm } from "../lib/motion";

export default function About() {
  return (
    <div>
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: calm }}
        className="mx-auto max-w-page px-6 pb-12 pt-20"
      >
        <HorizonMark className="h-12 w-20 text-clay" />
        <h1 className="font-display mt-8 max-w-3xl text-hero font-light leading-[0.98] text-ink">
          A small practice, kept honestly.
        </h1>
        <p className="mt-7 max-w-prose text-lg leading-relaxed text-ink-soft">
          PeacePractice rests on one idea: a meditation you keep beats a perfect one you abandon.
          So the unit here is five minutes — short enough to never have an excuse, repeatable
          enough to add up to twenty across a day.
        </p>
      </motion.section>

      <SectionReveal className="border-t border-ink/10">
        <div className="mx-auto grid max-w-page gap-12 px-6 py-16 md:grid-cols-2">
          <RevealItem>
            <Block
              kicker="The shape of it"
              title="Five toward twenty"
              body="Pick an intention, sit for five minutes with a slow breath guide, and the minutes are credited to your day. Four sittings make twenty — the day's practice. You can do it in one go or in pieces between everything else."
            />
          </RevealItem>
          <RevealItem>
            <Block
              kicker="Why intentions"
              title="A word to point the mind"
              body="Peace, Non-Violence, Forgiveness, Compassion, Love, Unity, Service. An intention isn't a goal to hit; it's a direction to lean. Some days you'll sit for compassion, some days just for quiet. Both are practice."
            />
          </RevealItem>
          <RevealItem>
            <Block
              kicker="Why it's shared"
              title="A room that's never empty"
              body="Solo meditation is easy to skip — no one's waiting. Here, thousands are sitting at any hour across the world's timezones. You can feel the room without anyone watching you. Belonging, without performance."
            />
          </RevealItem>
          <RevealItem>
            <Block
              kicker="Your data"
              title="Yours, on your device"
              body="No account, no email, no cloud. Your streak and minutes live in this browser and nowhere else. The community figures are a living model of real-world rhythms, not a feed of your private practice."
            />
          </RevealItem>
        </div>
      </SectionReveal>

      <SectionReveal className="border-t border-ink/10 bg-paper-deep/40">
        <div className="mx-auto max-w-page px-6 py-24 text-center">
          <RevealItem>
            <h2 className="font-display mx-auto max-w-2xl text-display font-light text-ink">
              You don't have to be good at it. You just have to sit.
            </h2>
          </RevealItem>
          <RevealItem>
            <div className="mt-10">
              <ButtonLink to="/onboard" size="lg">
                Begin a practice
              </ButtonLink>
            </div>
          </RevealItem>
        </div>
      </SectionReveal>
    </div>
  );
}

function Block({ kicker, title, body }: { kicker: string; title: string; body: string }) {
  return (
    <div>
      <p className="font-sans text-sm uppercase tracking-[0.26em] text-clay-deep">{kicker}</p>
      <h3 className="font-display mt-4 text-3xl text-ink">{title}</h3>
      <div className="mt-4 h-px w-10 bg-ink/20" />
      <p className="mt-5 max-w-prose leading-relaxed text-ink-soft">{body}</p>
    </div>
  );
}
