import { NavLink, Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { HorizonMark } from "../ui/HorizonMark";
import { Ring } from "../ui/Ring";
import { useJourney } from "../../state/journey";
import { usePlayer } from "../../state/player";
import { cn } from "../../lib/cn";
import { calm } from "../../lib/motion";
import {
  TodayIcon,
  CirclesIcon,
  CommunitiesIcon,
  FriendsIcon,
  YouIcon,
  SitIcon,
} from "./icons";

const TABS = [
  { to: "/today", label: "Today", Icon: TodayIcon },
  { to: "/circles", label: "Circles", Icon: CirclesIcon },
  { to: "/communities", label: "Communities", Icon: CommunitiesIcon },
  { to: "/friends", label: "Friends", Icon: FriendsIcon },
  { to: "/you", label: "You", Icon: YouIcon },
];

/**
 * The persistent app frame. A left rail on desktop, a bottom tab bar on mobile.
 * The view swaps in place (a quick cross-fade, not a page navigation feel), and
 * a global Sit action floats above everything.
 */
export function AppShell() {
  const location = useLocation();
  const { startSit } = usePlayer();

  return (
    <div className="min-h-screen md:grid md:grid-cols-[16rem_1fr]">
      <SideRail onSit={() => startSit()} />

      <div className="flex min-h-screen flex-col">
        <main className="flex-1 pb-28 md:pb-12">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: calm }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

      {/* Floating Sit action on mobile (the rail carries it on desktop). */}
      <button
        onClick={() => startSit()}
        className="fixed bottom-20 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-ink text-paper shadow-lg shadow-ink/25 transition-colors hover:bg-clay-deep md:hidden"
        aria-label="Sit now"
      >
        <SitIcon className="h-6 w-6" />
      </button>

      <MobileBar />
    </div>
  );
}

function SideRail({ onSit }: { onSit: () => void }) {
  const { todayMinutes, todayGoal, name } = useJourney();
  return (
    <aside className="sticky top-0 hidden h-screen flex-col border-r border-ink/10 bg-paper-deep/40 px-5 py-7 md:flex">
      <NavLink to="/today" className="flex items-center gap-2.5 px-2">
        <HorizonMark className="h-7 w-11 text-clay" />
        <span className="font-display text-lg tracking-tight text-ink">PeacePractice</span>
      </NavLink>

      <nav className="mt-9 flex flex-1 flex-col gap-1">
        {TABS.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 font-sans text-sm transition-colors",
                isActive ? "bg-paper text-ink" : "text-ink-soft hover:bg-paper/60 hover:text-ink",
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={cn("h-5 w-5", isActive ? "text-clay" : "text-ink-faint")} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={onSit}
        className="mt-4 flex items-center justify-center gap-2 rounded-full bg-ink py-3 font-sans text-sm font-medium text-paper transition-colors hover:bg-clay-deep"
      >
        <SitIcon className="h-4 w-4" />
        Sit now
      </button>

      <NavLink to="/you" className="mt-5 flex items-center gap-3 px-2 text-ink-soft">
        <Ring value={todayMinutes} max={todayGoal} size={34} thickness={3}>
          <span className="font-sans text-[10px] font-medium tabular-nums text-ink">
            {Math.round(todayMinutes)}
          </span>
        </Ring>
        <span className="text-sm">
          {name ?? "You"} · {Math.round(todayMinutes)}/{todayGoal}m
        </span>
      </NavLink>
    </aside>
  );
}

function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-ink/10 bg-paper/90 backdrop-blur md:hidden">
      <nav className="mx-auto grid max-w-md grid-cols-5 items-end px-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2">
        {TABS.map((t) => (
          <TabButton key={t.to} {...t} />
        ))}
      </nav>
    </div>
  );
}

function TabButton({ to, label, Icon }: { to: string; label: string; Icon: (p: { className?: string }) => JSX.Element }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex flex-col items-center gap-1 py-1 text-[11px] transition-colors",
          isActive ? "text-clay" : "text-ink-faint",
        )
      }
    >
      <Icon className="h-5 w-5" />
      {label}
    </NavLink>
  );
}
