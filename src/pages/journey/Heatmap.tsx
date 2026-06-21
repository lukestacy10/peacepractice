import { minutesByDay, dayKey, startOfLocalDay, type Session } from "../../state/journeyMath";
import { DAILY_GOAL_MINUTES } from "../../data/intentions";

const DAY = 86_400_000;
const WEEKS = 18; // ~4 months back, like a contribution graph

/**
 * A calendar heatmap of minutes sat per day. Clay ink deepens with minutes;
 * reaching the daily goal fills the cell. No green "GitHub" palette — paper + clay.
 */
export function Heatmap({ sessions }: { sessions: Session[] }) {
  const byDay = minutesByDay(sessions);
  const today = startOfLocalDay(Date.now());

  // Build columns (weeks), each a column of 7 days ending today (col-major).
  const totalDays = WEEKS * 7;
  const start = today - (totalDays - 1) * DAY;
  // Align start to the Sunday on/before `start`.
  const startDow = new Date(start).getDay();
  const gridStart = start - startDow * DAY;

  const cells: { key: string; minutes: number; future: boolean }[] = [];
  for (let i = 0; i < WEEKS * 7; i++) {
    const ms = gridStart + i * DAY;
    const key = dayKey(ms);
    cells.push({ key, minutes: byDay[key] ?? 0, future: ms > today });
  }

  return (
    <div>
      <div className="flex gap-[3px] overflow-x-auto pb-1">
        {Array.from({ length: WEEKS }).map((_, col) => (
          <div key={col} className="flex flex-col gap-[3px]">
            {Array.from({ length: 7 }).map((_, row) => {
              const cell = cells[col * 7 + row];
              return (
                <div
                  key={cell.key}
                  title={cell.future ? "" : `${cell.key} · ${cell.minutes} min`}
                  className="h-[14px] w-[14px] rounded-[3px]"
                  style={{ background: cellColor(cell.minutes, cell.future) }}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-ink-soft">
        <span>less</span>
        {[0, 5, 10, 15, 20].map((m) => (
          <span key={m} className="h-[14px] w-[14px] rounded-[3px]" style={{ background: cellColor(m, false) }} />
        ))}
        <span>more</span>
      </div>
    </div>
  );
}

function cellColor(minutes: number, future: boolean): string {
  if (future) return "transparent";
  if (minutes <= 0) return "rgba(31,36,33,0.06)";
  const t = Math.min(1, minutes / DAILY_GOAL_MINUTES);
  // Interpolate from faint clay to full clay; goal-reaching days are deepest.
  const alpha = 0.18 + t * 0.82;
  return `rgba(197, 107, 74, ${alpha.toFixed(2)})`;
}
