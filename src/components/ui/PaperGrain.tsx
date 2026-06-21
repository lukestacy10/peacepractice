/**
 * Fixed, full-viewport paper grain. Renders nothing visible itself — the
 * texture lives in the `.paper-grain::before` pseudo-element so it sits behind
 * all content without intercepting clicks.
 */
export function PaperGrain() {
  return <div className="paper-grain" aria-hidden="true" />;
}
