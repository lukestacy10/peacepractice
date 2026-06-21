export function StreakStat({
  label,
  value,
  unit,
}: {
  label: string;
  value: number | string;
  unit?: string;
}) {
  return (
    <div className="border-t border-ink/15 pt-4">
      <div className="font-display text-4xl tabular-nums text-ink md:text-5xl">
        {value}
        {unit && <span className="ml-1 font-sans text-base text-ink-soft">{unit}</span>}
      </div>
      <div className="mt-2 font-sans text-xs uppercase tracking-[0.22em] text-ink-soft">{label}</div>
    </div>
  );
}
