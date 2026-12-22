/**
 * Call ringtones, made in the browser so no audio file is needed. Browsers only play sound after the person
 * has clicked or tapped on the page once, so call `unlockRingtone` on the first interaction.
 */

let context: AudioContext | null = null;

/** Prepares sound. Safe to call many times. Needs a click or tap first in most browsers. */
export function unlockRingtone(): void {
  try {
    if (!context) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      context = new Ctor();
    }
    if (context.state === "suspended") void context.resume();
  } catch {
    // No audio support: the call still works, just without the sound.
  }
}

function burst(ctx: AudioContext, frequencies: number[], start: number, length: number) {
  for (const frequency of frequencies) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.18, start + 0.02);
    gain.gain.linearRampToValueAtTime(0, start + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + length + 0.05);
  }
}

/**
 * Starts a repeating ring. "incoming" is a double ring with a vibration on phones. "outgoing" is a softer
 * single tone while the partner's phone rings. Returns a function that stops it.
 */
export function startRingtone(kind: "incoming" | "outgoing"): () => void {
  if (!context) return () => {};
  const ctx = context;
  const ring = () => {
    if (ctx.state !== "running") return;
    const t = ctx.currentTime;
    if (kind === "incoming") {
      burst(ctx, [440, 480], t, 0.4);
      burst(ctx, [440, 480], t + 0.6, 0.4);
      if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate?.([400, 200, 400]);
    } else {
      burst(ctx, [425], t, 1.0);
    }
  };
  ring();
  const timer = setInterval(ring, kind === "incoming" ? 2500 : 3500);
  return () => clearInterval(timer);
}
