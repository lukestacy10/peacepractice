import { motion } from "framer-motion";
import { riseIn, stagger } from "../../lib/motion";
import { cn } from "../../lib/cn";

/**
 * Wraps a section so it fades + rises into view once, when scrolled near.
 * Children using <RevealItem> will stagger in.
 */
export function SectionReveal({
  className,
  children,
  as = "section",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "section" | "div" | "header" | "footer";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </MotionTag>
  );
}

export function RevealItem({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div variants={riseIn} className={cn(className)}>
      {children}
    </motion.div>
  );
}
