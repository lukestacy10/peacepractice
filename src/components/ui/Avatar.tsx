import { initials } from "../../data/social";
import { cn } from "../../lib/cn";

/**
 * Initials in a tinted disc — no photos, no emoji. A small clay dot marks a
 * person who is sitting right now.
 */
export function Avatar({
  name,
  hue,
  size = 40,
  sittingNow = false,
  className,
}: {
  name: string;
  hue: string;
  size?: number;
  sittingNow?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-grid shrink-0 place-items-center", className)}>
      <span
        className="grid place-items-center rounded-full font-sans font-medium text-paper"
        style={{ width: size, height: size, background: hue, fontSize: size * 0.36 }}
      >
        {initials(name)}
      </span>
      {sittingNow && (
        <span
          className="absolute bottom-0 right-0 rounded-full border-2 border-paper bg-clay"
          style={{ width: size * 0.3, height: size * 0.3 }}
          title="Sitting now"
        />
      )}
    </span>
  );
}

/** Overlapping avatars for "who's here" rows. */
export function AvatarStack({
  people,
  size = 32,
  max = 5,
}: {
  people: { name: string; hue: string }[];
  size?: number;
  max?: number;
}) {
  const shown = people.slice(0, max);
  const extra = people.length - shown.length;
  return (
    <div className="flex items-center">
      {shown.map((p, i) => (
        <span key={i} style={{ marginLeft: i === 0 ? 0 : -size * 0.3 }} className="ring-2 ring-paper rounded-full">
          <Avatar name={p.name} hue={p.hue} size={size} />
        </span>
      ))}
      {extra > 0 && (
        <span
          className="grid place-items-center rounded-full bg-paper-edge font-sans text-ink-soft ring-2 ring-paper"
          style={{ width: size, height: size, marginLeft: -size * 0.3, fontSize: size * 0.32 }}
        >
          +{extra}
        </span>
      )}
    </div>
  );
}
