import { useState } from "react";
import { getIntention, type IntentionId, type SessionLength } from "../../data/intentions";
import { useJourney } from "../../state/journey";
import { SetupSheet } from "./SetupSheet";
import { SessionPlayer } from "./SessionPlayer";

interface Options {
  intention?: IntentionId;
  length?: SessionLength;
  immediate?: boolean;
  context?: string;
}

/**
 * The full-screen sit flow, shown as an overlay above the app shell. Starts on
 * a quick setup sheet (pick intention + length), unless `immediate` was set —
 * then it drops straight into the sit (used when joining a circle).
 */
export function PlayerOverlay({ options, onClose }: { options: Options; onClose: () => void }) {
  const { preferredIntention } = useJourney();

  const [chosen, setChosen] = useState<{ intention: IntentionId; length: SessionLength } | null>(
    options.immediate
      ? { intention: options.intention ?? preferredIntention, length: options.length ?? 5 }
      : null,
  );

  if (!chosen) {
    return (
      <SetupSheet
        defaultIntention={options.intention ?? preferredIntention}
        defaultLength={options.length ?? 5}
        contextLabel={options.context}
        onCancel={onClose}
        onBegin={(intention, length) => setChosen({ intention, length })}
      />
    );
  }

  return (
    <SessionPlayer
      intention={getIntention(chosen.intention)}
      length={chosen.length}
      onExit={onClose}
      onDone={onClose}
    />
  );
}
