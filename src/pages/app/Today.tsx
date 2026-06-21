import { Link } from "react-router-dom";
import { useJourney } from "../../state/journey";
import { useSocial } from "../../state/social";
import { usePlayer } from "../../state/player";
import { CIRCLES_BY_ID } from "../../data/social";
import { getIntention } from "../../data/intentions";
import { Ring } from "../../components/ui/Ring";
import { Avatar } from "../../components/ui/Avatar";
import { HorizonMark } from "../../components/ui/HorizonMark";
import { practitionersNow } from "../../state/community";

export default function Today() {
  const { name, todayMinutes, todayGoal, streak, preferredIntention } = useJourney();
  const { friends, personActivity, nextCircle, joinedCircles } = useSocial();
  const { startSit } = usePlayer();
  const hue = getIntention(preferredIntention).hue;

  const greeting = timeGreeting();
  const next = nextCircle();
  const nextC = next ? CIRCLES_BY_ID[next.id] : null;

  const sittingFriends = friends.filter((f) => personActivity(f.id).sittingNow);

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 md:px-8 md:py-10">
      <header className="flex items-center justify-between">
        <div>
          <p className="font-sans text-sm text-ink-soft">{greeting},</p>
          <h1 className="font-display text-4xl font-light text-ink">{name ?? "friend"}.</h1>
        </div>
        <HorizonMark className="hidden h-8 w-12 text-clay sm:block" />
      </header>

      {/* Today card: ring + quick sit */}
      <section className="mt-7 rounded-3xl border border-ink/10 bg-paper-deep/50 p-6 md:p-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
          <Ring value={todayMinutes} max={todayGoal} size={150} color={hue}>
            <div className="text-center">
              <div className="font-display text-4xl tabular-nums text-ink">{Math.round(todayMinutes)}</div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-ink-soft">of {todayGoal} min</div>
            </div>
          </Ring>
          <div className="flex-1 text-center sm:text-left">
            <h2 className="font-display text-2xl text-ink">
              {todayMinutes >= todayGoal ? "Today is complete." : "Add five minutes."}
            </h2>
            <p className="mt-2 text-ink-soft">
              {todayMinutes >= todayGoal
                ? "You've reached the full practice. Anything more is a gift."
                : `${Math.max(0, todayGoal - Math.round(todayMinutes))} minutes left to close the day.`}
              {streak > 1 && ` · ${streak}-day streak`}
            </p>
            <button
              onClick={() => startSit()}
              className="mt-5 rounded-full px-6 py-3 font-sans text-sm font-medium text-paper transition-opacity hover:opacity-90"
              style={{ background: hue }}
            >
              Begin a sit
            </button>
          </div>
        </div>
      </section>

      {/* Next circle */}
      {nextC && (
        <Tile
          kicker="Your next circle"
          accent={getIntention(nextC.intention).hue}
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl text-ink">{nextC.name}</h3>
              <p className="mt-1 text-sm text-ink-soft">
                {next!.minutesUntil <= 1
                  ? "Starting now — join them"
                  : `Begins in ${formatUntil(next!.minutesUntil)} · ${nextC.cadence}`}
              </p>
            </div>
            <button
              onClick={() => startSit({ intention: nextC.intention, length: 5, immediate: true, context: nextC.name })}
              className="shrink-0 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-clay-deep"
            >
              Sit with them
            </button>
          </div>
        </Tile>
      )}

      {/* Friends activity */}
      <Tile kicker="Among your friends" accent="#7C7FA3">
        {friends.length === 0 ? (
          <p className="text-ink-soft">
            No friends yet.{" "}
            <Link to="/friends" className="link-quiet text-ink">Find a few</Link> to sit alongside.
          </p>
        ) : (
          <>
            <p className="text-sm text-ink-soft">
              {sittingFriends.length > 0
                ? `${sittingFriends.length} sitting right now.`
                : "Quietly keeping their practice today."}
            </p>
            <ul className="mt-4 space-y-3">
              {friends.slice(0, 4).map((f) => {
                const a = personActivity(f.id);
                return (
                  <li key={f.id} className="flex items-center gap-3">
                    <Avatar name={f.name} hue={f.hue} size={38} sittingNow={a.sittingNow} />
                    <div className="min-w-0 flex-1">
                      <p className="text-ink">
                        {f.name} <span className="text-ink-faint">· {f.place}</span>
                      </p>
                      <p className="text-xs text-ink-soft">
                        {a.sittingNow ? (
                          <span style={{ color: getIntention(a.intention).hue }}>
                            sitting for {getIntention(a.intention).name.toLowerCase()}
                          </span>
                        ) : (
                          `${a.streak}-day streak · ${a.lastSatLabel}`
                        )}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Link to="/friends" className="mt-4 inline-block link-quiet text-sm text-ink-soft">
              All friends
            </Link>
          </>
        )}
      </Tile>

      <p className="mt-8 text-center text-xs text-ink-faint">
        {practitionersNow().toLocaleString()} people are practicing somewhere right now ·{" "}
        {joinedCircles.size} circle{joinedCircles.size === 1 ? "" : "s"} joined
      </p>
    </div>
  );
}

function Tile({
  kicker,
  accent,
  children,
}: {
  kicker: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-5 rounded-3xl border border-ink/10 bg-paper-deep/40 p-6">
      <div className="mb-4 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full" style={{ background: accent }} />
        <p className="font-sans text-xs uppercase tracking-[0.26em] text-ink-soft">{kicker}</p>
      </div>
      {children}
    </section>
  );
}

function timeGreeting(): string {
  const h = new Date().getHours();
  if (h < 5) return "Still awake";
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  if (h < 21) return "Good evening";
  return "Winding down";
}

function formatUntil(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}
