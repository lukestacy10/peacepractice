import { useState } from "react";
import { useSocial } from "../../state/social";
import { usePlayer } from "../../state/player";
import { getIntention } from "../../data/intentions";
import { Avatar } from "../../components/ui/Avatar";
import type { Person } from "../../data/social";

export default function Friends() {
  const { friends, suggestedFriends, addFriend, removeFriend, personActivity } = useSocial();
  const { startSit } = usePlayer();
  const [nudged, setNudged] = useState<Set<string>>(new Set());

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 md:px-8 md:py-10">
      <header>
        <p className="font-sans text-sm uppercase tracking-[0.26em] text-ink-soft">Friends</p>
        <h1 className="font-display mt-2 text-4xl font-light text-ink">Quiet company.</h1>
        <p className="mt-3 max-w-prose text-ink-soft">
          A short list of people whose practice you can see, and who can see yours. No feeds to
          perform for — just the gentle accountability of not sitting alone.
        </p>
      </header>

      {/* Your friends */}
      <section className="mt-8">
        <h2 className="font-display text-xl text-ink">Your circle</h2>
        {friends.length === 0 ? (
          <p className="mt-3 text-ink-soft">No friends yet — add a few below.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {friends.map((f) => {
              const a = personActivity(f.id);
              const hue = getIntention(a.intention).hue;
              return (
                <li
                  key={f.id}
                  className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-paper-deep/40 p-4"
                >
                  <Avatar name={f.name} hue={f.hue} size={48} sittingNow={a.sittingNow} />
                  <div className="min-w-0 flex-1">
                    <p className="text-ink">
                      {f.name} <span className="text-ink-faint">· {f.place}</span>
                    </p>
                    <p className="text-sm text-ink-soft">
                      {a.sittingNow ? (
                        <span style={{ color: hue }}>sitting for {getIntention(a.intention).name.toLowerCase()} now</span>
                      ) : (
                        <>
                          {a.streak}-day streak · {a.minutesToday}/20 today · {a.lastSatLabel}
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      onClick={() => {
                        startSit({ intention: a.intention, length: 5, context: `Sitting with ${f.name}` });
                      }}
                      className="rounded-full bg-ink px-4 py-2 text-xs font-medium text-paper transition-colors hover:bg-clay-deep"
                    >
                      Sit together
                    </button>
                    <button
                      onClick={() => setNudged((s) => new Set(s).add(f.id))}
                      disabled={nudged.has(f.id)}
                      className="rounded-full border border-ink/20 px-4 py-2 text-xs font-medium text-ink-soft transition-colors hover:border-ink/40 disabled:opacity-50"
                    >
                      {nudged.has(f.id) ? "Nudged ✓" : "Nudge"}
                    </button>
                    <FriendMenu onRemove={() => removeFriend(f.id)} />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Suggested */}
      {suggestedFriends.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-xl text-ink">People you might sit with</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {suggestedFriends.map((p) => (
              <SuggestionRow key={p.id} person={p} onAdd={() => addFriend(p.id)} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function SuggestionRow({ person, onAdd }: { person: Person; onAdd: () => void }) {
  const { personActivity } = useSocial();
  const a = personActivity(person.id);
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-paper-deep/30 p-4">
      <Avatar name={person.name} hue={person.hue} size={42} sittingNow={a.sittingNow} />
      <div className="min-w-0 flex-1">
        <p className="text-ink">{person.name}</p>
        <p className="text-xs text-ink-soft">{person.place} · {a.streak}-day streak</p>
      </div>
      <button
        onClick={onAdd}
        className="shrink-0 rounded-full border border-ink px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
      >
        Add
      </button>
    </div>
  );
}

function FriendMenu({ onRemove }: { onRemove: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="More"
        className="grid h-8 w-8 place-items-center rounded-full text-ink-soft transition-colors hover:bg-paper-deep"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <circle cx="5" cy="12" r="1.6" />
          <circle cx="12" cy="12" r="1.6" />
          <circle cx="19" cy="12" r="1.6" />
        </svg>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-20 mt-1 w-36 overflow-hidden rounded-xl border border-ink/10 bg-paper shadow-lg">
            <button
              onClick={() => {
                onRemove();
                setOpen(false);
              }}
              className="block w-full px-4 py-2.5 text-left text-sm text-ink-soft transition-colors hover:bg-paper-deep"
            >
              Remove friend
            </button>
          </div>
        </>
      )}
    </div>
  );
}
