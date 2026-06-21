import { useState } from "react";
import { useJourney } from "../../state/journey";
import { useSocial } from "../../state/social";
import { usePlayer } from "../../state/player";
import { getIntention } from "../../data/intentions";
import { Avatar } from "../../components/ui/Avatar";
import { Ring } from "../../components/ui/Ring";
import { StreakStat } from "../journey/StreakStat";
import { Heatmap } from "../journey/Heatmap";
import { IntentionBreakdown } from "../journey/IntentionBreakdown";

export default function You() {
  const { name, sessions, todayMinutes, todayGoal, streak, longest, stats, preferredIntention, completeOnboarding, reset } =
    useJourney();
  const { friends, joinedCircles, joinedCommunities } = useSocial();
  const { startSit } = usePlayer();
  const hue = getIntention(preferredIntention).hue;

  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(name ?? "");

  const hasPracticed = sessions.length > 0;

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 md:px-8 md:py-10">
      {/* Profile header */}
      <header className="flex items-center gap-5">
        <Avatar name={name ?? "You"} hue={hue} size={72} />
        <div className="min-w-0 flex-1">
          {editing ? (
            <div className="flex items-center gap-2">
              <input
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                className="w-full max-w-xs border-b border-ink/30 bg-transparent pb-1 font-display text-3xl text-ink outline-none focus:border-clay"
                autoFocus
              />
              <button
                onClick={() => {
                  completeOnboarding(draftName, preferredIntention);
                  setEditing(false);
                }}
                className="rounded-full bg-ink px-4 py-1.5 text-sm text-paper"
              >
                Save
              </button>
            </div>
          ) : (
            <h1 className="flex items-center gap-3 font-display text-3xl font-light text-ink">
              {name ?? "You"}
              <button onClick={() => setEditing(true)} className="link-quiet text-sm text-ink-soft">
                edit
              </button>
            </h1>
          )}
          <p className="mt-1 text-sm text-ink-soft">
            {friends.length} friends · {joinedCircles.size} circles · {joinedCommunities.size} communities
          </p>
        </div>
      </header>

      {!hasPracticed ? (
        <div className="mt-12 rounded-3xl border border-ink/10 bg-paper-deep/40 p-10 text-center">
          <h2 className="font-display text-2xl text-ink">Your journey starts with one sit.</h2>
          <p className="mx-auto mt-3 max-w-md text-ink-soft">
            Sit for even five minutes and this page fills with your streak, your minutes, and a map
            of every day you showed up.
          </p>
          <button
            onClick={() => startSit()}
            className="mt-6 rounded-full px-6 py-3 text-sm font-medium text-paper"
            style={{ background: hue }}
          >
            Begin your first sit
          </button>
        </div>
      ) : (
        <>
          {/* Ring + stats */}
          <div className="mt-10 grid gap-10 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="grid place-items-center">
              <Ring value={todayMinutes} max={todayGoal} size={170} color={hue}>
                <div className="text-center">
                  <div className="font-display text-4xl tabular-nums text-ink">{Math.round(todayMinutes)}</div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-ink-soft">of {todayGoal} today</div>
                </div>
              </Ring>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
              <StreakStat label="Current streak" value={streak} unit={streak === 1 ? "day" : "days"} />
              <StreakStat label="Longest streak" value={longest} unit={longest === 1 ? "day" : "days"} />
              <StreakStat label="Total minutes" value={Math.round(stats.totalMinutes)} />
              <StreakStat label="Days practiced" value={stats.daysPracticed} />
            </div>
          </div>

          {/* Heatmap */}
          <section className="mt-14">
            <h2 className="font-display text-xl text-ink">Every day you've sat</h2>
            <p className="mt-2 max-w-prose text-sm text-ink-soft">
              Deeper clay means more minutes; full squares are days you reached twenty.
            </p>
            <div className="mt-6">
              <Heatmap sessions={sessions} />
            </div>
          </section>

          {/* Breakdown */}
          <section className="mt-14">
            <h2 className="font-display text-xl text-ink">Where your minutes have gone</h2>
            <div className="mt-6">
              <IntentionBreakdown stats={stats} />
            </div>
          </section>
        </>
      )}

      {/* Settings */}
      <section className="mt-14 rounded-2xl border border-ink/10 bg-paper-deep/30 p-6">
        <h2 className="font-display text-lg text-ink">Settings</h2>
        <div className="mt-4 flex flex-col gap-3 text-sm">
          <p className="text-ink-soft">
            Everything lives in this browser — no account, no cloud. Clearing it can't be undone.
          </p>
          <button
            onClick={() => {
              if (confirm("Clear your practice and start fresh? This can't be undone.")) reset();
            }}
            className="self-start rounded-full border border-ink/20 px-4 py-2 font-medium text-ink-soft transition-colors hover:border-clay hover:text-clay-deep"
          >
            Reset my practice
          </button>
        </div>
      </section>
    </div>
  );
}
