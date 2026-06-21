import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { calm } from "../../lib/motion";

/**
 * A right-side detail panel (a bottom sheet on small screens). Used so things
 * open in place instead of navigating away — the app-like feel.
 */
export function Drawer({
  open,
  onClose,
  children,
  accent = "#C56B4A",
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  accent?: string;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-40">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/30 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: calm }}
            className="absolute right-0 top-0 hidden h-full w-full max-w-md overflow-y-auto bg-paper sm:block"
            style={{ borderTop: `3px solid ${accent}` }}
          >
            <PanelChrome onClose={onClose}>{children}</PanelChrome>
          </motion.div>
          {/* Mobile: bottom sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.4, ease: calm }}
            className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-3xl bg-paper sm:hidden"
            style={{ borderTop: `3px solid ${accent}` }}
          >
            <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-ink/15" />
            <PanelChrome onClose={onClose}>{children}</PanelChrome>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function PanelChrome({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="relative p-7">
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-paper-deep"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      {children}
    </div>
  );
}
