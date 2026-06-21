/**
 * Generated audio — no asset files, no licensing. A soft completion chime and an
 * optional low ambient drone, both synthesized with the WebAudio API.
 *
 * Everything is lazy: the AudioContext is only created on first user gesture
 * (browsers block autoplay otherwise).
 */

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/** A warm two-note bell to close a session. */
export function playChime() {
  const ac = audio();
  if (!ac) return;
  const now = ac.currentTime;
  // A gentle perfect fifth — root then a touch higher, both decaying.
  ringTone(ac, 396, now, 2.6, 0.18); // root
  ringTone(ac, 528, now + 0.12, 2.8, 0.14); // fifth-ish, slightly delayed
}

function ringTone(ac: AudioContext, freq: number, at: number, dur: number, peak: number) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;

  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(peak, at + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);

  osc.connect(gain).connect(ac.destination);
  osc.start(at);
  osc.stop(at + dur + 0.05);
}

/** A barely-there ambient drone. Returns a stop() you call to fade it out. */
export function startAmbient(): () => void {
  const ac = audio();
  if (!ac) return () => {};
  const now = ac.currentTime;

  const master = ac.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.05, now + 3); // fade in slowly
  master.connect(ac.destination);

  // Two detuned low oscillators + a slow tremolo for a living, breathing pad.
  const freqs = [110, 110 * 1.5];
  const oscs = freqs.map((f) => {
    const osc = ac.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f;
    const g = ac.createGain();
    g.gain.value = 0.5;
    osc.connect(g).connect(master);
    osc.start();
    return osc;
  });

  const lfo = ac.createOscillator();
  const lfoGain = ac.createGain();
  lfo.frequency.value = 0.1; // ~10s swell
  lfoGain.gain.value = 0.02;
  lfo.connect(lfoGain).connect(master.gain);
  lfo.start();

  return () => {
    const t = ac.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), t);
    master.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
    oscs.forEach((o) => o.stop(t + 1.6));
    lfo.stop(t + 1.6);
  };
}
