import { useState } from "react";
import { CIRCLES, CIRCLES_BY_ID, PEOPLE, PEOPLE_BY_ID, type Circle } from "../../data/social";
import { getIntention } from "../../data/intentions";
import { useSocial } from "../../state/social";
import { usePlayer } from "../../state/player";
import { Avatar, AvatarStack } from "../../components/ui/Avatar";
import { Drawer } from "../../components/ui/Drawer";
import { cn } from "../../lib/cn";

export default function Circles() {
  const { joinedCircles, toggleCircle, circleMembers, circleSittingNow } = useSocial();
  const { startSit } = usePlayer();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = openId ? CIRCLES_BY_ID[openId] : null;

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 md:px-8 md:py-10">
      <header>
        <p className="font-sans text-sm uppercase tracking-[0.26em] text-ink-soft">Meditation circles</p>
        <h1 className="font-display mt-2 text-4xl font-light text-ink">Sit on a schedule, together.</h1>
        <p className="mt-3 max-w-prose text-ink-soft">
          Circles meet at the same time each day. Join one, and you'll have a standing invitation —
          and company when you arrive.
        </p>
      </header>

      <ul className="mt-8 space-y-4">
        {CIRCLES.map((c) => {
          const joined = joinedCircles.has(c.id);
          const hue = getIntention(c.intention).hue;
          const sitting = circleSittingNow(c.id);
          return (
            <li
              key={c.id}
              className="rounded-2xl border border-ink/10 bg-paper-deep/40 p-5 transition-colors hover:border-ink/20"
            >
              <div className="flex items-start gap-4">
                <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full" style={{ background: hue }} />
                <div className="min-w-0 flex-1">
                  <button onClick={() => setOpenId(c.id)} className="text-left">
                    <h3 className="font-display text-2xl text-ink">{c.name}</h3>
                  </button>
                  <p className="mt-1 text-sm text-ink-soft">{c.cadence}</p>
                  <p className="mt-2 text-ink-soft">{c.blurb}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
                    <span>{circleMembers(c.id, c.baseMembers).toLocaleString()} members</span>
                    {sitting > 0 && (
                      <span className="flex items-center gap-1.5" style={{ color: hue }}>
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: hue }} />
                        {sitting} sitting now
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => toggleCircle(c.id)}
                      className={cn(
                        "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                        joined
                          ? "border border-ink/20 text-ink-soft hover:border-ink/40"
                          : "bg-ink text-paper hover:bg-clay-deep",
                      )}
                    >
                      {joined ? "Joined ✓" : "Join circle"}
                    </button>
                    <button
                      onClick={() =>
                        startSit({ intention: c.intention, length: 5, immediate: true, context: c.name })
                      }
                      className="rounded-full px-4 py-2 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                      style={{ background: hue }}
                    >
                      Sit now
                    </button>
                    <button onClick={() => setOpenId(c.id)} className="link-quiet text-sm text-ink-soft">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <Drawer open={open !== null} onClose={() => setOpenId(null)} accent={open ? getIntention(open.intention).hue : undefined}>
        {open && <CircleDetail circle={open} />}
      </Drawer>
    </div>
  );
}

function CircleDetail({ circle }: { circle: Circle }) {
  const { joinedCircles, toggleCircle, circleMembers, circleSittingNow, personActivity } = useSocial();
  const { startSit } = usePlayer();
  const hue = getIntention(circle.intention).hue;
  const joined = joinedCircles.has(circle.id);
  const host = PEOPLE_BY_ID[circle.hostId];

  // A stable handful of "members" for the panel.
  const members = PEOPLE.filter((p) => p.id !== host.id).slice(0, 6);

  return (
    <div>
      <span className="inline-block rounded-full px-3 py-1 text-xs font-medium text-paper" style={{ background: hue }}>
        {getIntention(circle.intention).name}
      </span>
      <h2 className="font-display mt-4 text-3xl text-ink">{circle.name}</h2>
      <p className="mt-1 text-sm text-ink-soft">{circle.cadence}</p>
      <p className="mt-4 leading-relaxed text-ink-soft">{circle.blurb}</p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <Stat label="Members" value={circleMembers(circle.id, circle.baseMembers).toLocaleString()} />
        <Stat label="Sitting now" value={String(circleSittingNow(circle.id))} />
      </div>

      <div className="mt-6">
        <p className="font-sans text-xs uppercase tracking-[0.24em] text-ink-soft">Hosted by</p>
        <div className="mt-3 flex items-center gap-3">
          <Avatar name={host.name} hue={host.hue} size={42} sittingNow={personActivity(host.id).sittingNow} />
          <div>
            <p className="text-ink">{host.name}</p>
            <p className="text-xs text-ink-soft">{host.place}</p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <p className="font-sans text-xs uppercase tracking-[0.24em] text-ink-soft">Who's here</p>
        <div className="mt-3">
          <AvatarStack people={members} size={36} max={6} />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <button
          onClick={() => startSit({ intention: circle.intention, length: 5, immediate: true, context: circle.name })}
          className="rounded-full py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          style={{ background: hue }}
        >
          Sit with the circle
        </button>
        <button
          onClick={() => toggleCircle(circle.id)}
          className={cn(
            "rounded-full border py-3 text-sm font-medium transition-colors",
            joined ? "border-ink/20 text-ink-soft hover:border-ink/40" : "border-ink bg-ink text-paper",
          )}
        >
          {joined ? "Leave circle" : "Join circle"}
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-ink/10 bg-paper-deep/50 p-4">
      <div className="font-display text-2xl tabular-nums text-ink">{value}</div>
      <div className="mt-1 font-sans text-xs uppercase tracking-[0.18em] text-ink-soft">{label}</div>
    </div>
  );
}
