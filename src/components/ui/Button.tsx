import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/cn";

type Variant = "solid" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-sans font-medium tracking-tight " +
  "rounded-full transition-all duration-300 ease-calm focus-visible:outline-none " +
  "focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-paper disabled:opacity-50 disabled:pointer-events-none select-none";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-paper hover:bg-clay-deep",
  outline: "border border-ink/25 text-ink hover:border-ink/60 hover:bg-paper-deep",
  ghost: "text-ink hover:bg-paper-deep",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-8 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
}

export const Button = forwardRef<
  HTMLButtonElement,
  CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>
>(function Button({ variant = "solid", size = "md", className, ...props }, ref) {
  return (
    <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props} />
  );
});

export function ButtonLink({
  to,
  variant = "solid",
  size = "md",
  className,
  children,
}: CommonProps & { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className={cn(base, variants[variant], sizes[size], className)}>
      {children}
    </Link>
  );
}
