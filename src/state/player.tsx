import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { IntentionId, SessionLength } from "../data/intentions";
import { PlayerOverlay } from "../features/player/PlayerOverlay";

interface StartOptions {
  intention?: IntentionId;
  length?: SessionLength;
  /** Skip the setup sheet and begin immediately (e.g. joining a circle sit). */
  immediate?: boolean;
  /** Label shown on the setup sheet, e.g. a circle name. */
  context?: string;
}

interface PlayerContextValue {
  startSit: (opts?: StartOptions) => void;
  close: () => void;
  active: boolean;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [opts, setOpts] = useState<StartOptions | null>(null);

  const startSit = useCallback((o?: StartOptions) => setOpts(o ?? {}), []);
  const close = useCallback(() => setOpts(null), []);

  return (
    <PlayerContext.Provider value={{ startSit, close, active: opts !== null }}>
      {children}
      <AnimatePresence>
        {opts !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-paper"
          >
            <PlayerOverlay options={opts} onClose={close} />
          </motion.div>
        )}
      </AnimatePresence>
    </PlayerContext.Provider>
  );
}

export function usePlayer(): PlayerContextValue {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within <PlayerProvider>");
  return ctx;
}
