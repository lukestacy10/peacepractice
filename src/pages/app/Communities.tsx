import { useState } from "react";
import { COMMUNITIES, PEOPLE, type Community } from "../../data/social";
import { getIntention, type IntentionId } from "../../data/intentions";
import { useSocial } from "../../state/social";
import { usePlayer } from "../../state/player";
import { AvatarStack } from "../../components/ui/Avatar";
import { Drawer } from "../../components/ui/Drawer";
import { cn } from "../../lib/cn";

function themeHue(theme: IntentionId | "general"): string {
  return theme === "general" ? "#8A8F87" : getIntention(theme).hue;
}

export default function Communities() {
  const { joinedCommunities, toggleCommunity, communityMembers } = useSocial();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = openId ? COMMUNITIES.find((c) => c.id === openId) ?? null : null;

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 md:px-8 md:py-10">
      <header>
        <p className="font-sans text-sm uppercase tracking-[0.26em] text-ink-soft">Communities</p>
        <h1 className="font-display mt-2 text-4xl font-light text-ink">Find your people.</h1>
        <p className="mt-3 max-w-prose text-ink-soft">
          Larger rooms gathered around a theme or a rhythm. Join the ones that feel like yours; leave
          any time. Your membership is yours alone.
        </p>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {COMMUNITIES.map((c) => {
          const joined = joinedCommunities.has(c.id);
          const hue = themeHue(c.theme);
          return (
            <div
              key={c.id}
              className="flex flex-col rounded-2xl border border-ink/10 bg-paper-deep/40 p-5 transition-colors hover:border-ink/20"
            >
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: hue }} />
                <span className="font-sans text-xs uppercase tracking-[0.2em]" style={{ color: hue }}>
                  {c.theme === "general" ? "Open" : getIntention(c.theme).name}
                </span>
              </div>
              <button onClick={() => setOpenId(c.id)} className="mt-3 text-left">
                <h3 className="font-display text-2xl text-ink">{c.name}</h3>
              </button>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{c.blurb}</p>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-ink-soft">
                  {communityMembers(c.id, c.baseMembers).toLocaleString()} members
                </span>
                <button
                  onClick={() => toggleCommunity(c.id)}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    joined
                      ? "border border-ink/20 text-ink-soft hover:border-ink/40"
                      : "bg-ink text-paper hover:bg-clay-deep",
                  )}
                >
                  {joined ? "Joined ✓" : "Join"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Drawer open={open !== null} onClose={() => setOpenId(null)} accent={open ? themeHue(open.theme) : undefined}>
        {open && <CommunityDetail community={open} />}
      </Drawer>
    </div>
  );
}

function CommunityDetail({ community }: { community: Community }) {
  const { joinedCommunities, toggleCommunity, communityMembers } = useSocial();
  const { startSit } = usePlayer();
  const hue = themeHue(community.theme);
  const joined = joinedCommunities.has(community.id);
  const members = PEOPLE.slice(0, 8);

  // A small, stable community feed.
  const feed = buildFeed(community);

  return (
    <div>
      <span className="inline-block rounded-full px-3 py-1 text-xs font-medium text-paper" style={{ background: hue }}>
        {community.theme === "general" ? "Open to all" : getIntention(community.theme).name}
      </span>
      <h2 className="font-display mt-4 text-3xl text-ink">{community.name}</h2>
      <p className="mt-4 leading-relaxed text-ink-soft">{community.blurb}</p>

      <div className="mt-6 flex items-center justify-between">
        <AvatarStack people={members} size={34} max={6} />
        <span className="text-sm text-ink-soft">
          {communityMembers(community.id, community.baseMembers).toLocaleString()} members
        </span>
      </div>

      <div className="mt-7">
        <p className="font-sans text-xs uppercase tracking-[0.24em] text-ink-soft">In the room</p>
        <ul className="mt-3 space-y-3">
          {feed.map((f, i) => (
            <li key={i} className="border-b border-ink/8 pb-3 text-sm last:border-0">
              <span className="text-ink">{f.who}</span>{" "}
              <span className="text-ink-soft">{f.what}</span>
              <span className="ml-1 text-ink-faint">· {f.when}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        {community.theme !== "general" && (
          <button
            onClick={() => startSit({ intention: community.theme as IntentionId, length: 5, context: community.name })}
            className="rounded-full py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            style={{ background: hue }}
          >
            Sit for {getIntention(community.theme as IntentionId).name.toLowerCase()}
          </button>
        )}
        <button
          onClick={() => toggleCommunity(community.id)}
          className={cn(
            "rounded-full border py-3 text-sm font-medium transition-colors",
            joined ? "border-ink/20 text-ink-soft hover:border-ink/40" : "border-ink bg-ink text-paper",
          )}
        >
          {joined ? "Leave community" : "Join community"}
        </button>
      </div>
    </div>
  );
}

function buildFeed(community: Community) {
  const p = PEOPLE;
  const theme = community.theme === "general" ? "peace" : community.theme;
  const name = getIntention(theme).name.toLowerCase();
  return [
    { who: p[0].name, what: `sat for ${name} this morning`, when: "2h ago" },
    { who: p[3].name, what: "reached a 30-day streak", when: "5h ago" },
    { who: p[6].name, what: "welcomed three new members", when: "yesterday" },
    { who: p[2].name, what: `dedicated their sit to someone struggling`, when: "yesterday" },
  ];
}
