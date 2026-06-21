import { cn } from "../../lib/cn";

/**
 * A quiet content well. Texture, not shadow: a faint deepened paper fill and a
 * hairline ink border. No drop shadows, no glass.
 */
export function Card({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-2xl border border-ink/10 bg-paper-deep/60 p-6", className)}
      {...props}
    >
      {children}
    </div>
  );
}
