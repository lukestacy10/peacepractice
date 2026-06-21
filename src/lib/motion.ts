import type { Variants } from "framer-motion";

/** The single shared easing — calm, no overshoot. */
export const calm = [0.22, 1, 0.36, 1] as const;

/** Standard editorial entrance: fade + 12px rise. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: calm },
  },
};

/** Container that staggers its children's entrances ~80ms apart. */
export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

/** True when the user prefers reduced motion (guards the breath animation, etc). */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
