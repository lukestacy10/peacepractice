import { INTENTIONS } from "../../data/intentions";
import type { JourneyTotals } from "../../state/journeyMath";

/** Horizontal bars showing how minutes are distributed across intentions. */
export function IntentionBreakdown({ stats }: { stats: JourneyTotals }) {
  const max = Math.max(1, ...INTENTIONS.map((i) => stats.byIntention[i.id] ?? 0));
  const ordered = [...INTENTIONS].sort(
    (a, b) => (stats.byIntention[b.id] ?? 0) - (stats.byIntention[a.id] ?? 0),
  );

  return (
    <div className="space-y-4">
      {ordered.map((it) => {
        const mins = stats.byIntention[it.id] ?? 0;
        const pct = (mins / max) * 100;
        return (
          <div key={it.id} className="grid grid-cols-[7.5rem_1fr_3rem] items-center gap-4">
            <span className="font-sans text-sm text-ink">{it.name}</span>
            <div className="h-2 overflow-hidden rounded-full bg-ink/8">
              <div
                className="h-full rounded-full transition-[width] duration-700 ease-calm"
                style={{ width: `${pct}%`, background: it.hue }}
              />
            </div>
            <span className="text-right font-sans text-sm tabular-nums text-ink-soft">
              {Math.round(mins)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
