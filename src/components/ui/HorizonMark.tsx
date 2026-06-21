import { cn } from "../../lib/cn";

/**
 * The recurring brand mark: a low sun over a single horizon line, drawn by hand
 * (slightly irregular rays, off-center). Used in the header and as a section
 * ornament. Inherits color via `currentColor` so it tints to ink or clay.
 */
export function HorizonMark({
  className,
  title = "PeacePractice",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 40"
      role="img"
      aria-label={title}
      className={cn("block", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      {/* sun */}
      <circle cx="32" cy="26" r="9" />
      {/* a few uneven rays, only on the upper arc */}
      <path d="M32 9.5v-5.5" />
      <path d="M44.5 13.5l3.4-3.9" />
      <path d="M19.2 13.2l-3.1-3.6" />
      <path d="M50 24.5l4.8-0.6" opacity="0.7" />
      <path d="M14 24.2l-4.6-0.5" opacity="0.7" />
      {/* horizon — one confident line, sun resting on it */}
      <path d="M2 35.5h60" strokeWidth="1.8" />
    </svg>
  );
}
