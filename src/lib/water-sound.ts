let ctx: AudioContext | null = null;
const active = new Set<GainNode>();

const KEY = "fgp-sound-enabled";

export function soundEnabled(): boolean {
  if (typeof localStorage === "undefined") return true;
  return localStorage.getItem(KEY) !== "off";
}

export function setSoundEnabled(value: boolean) {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(KEY, value ? "on" : "off");
  if (!value) active.forEach((g) => g.disconnect());
}

function getCtx(): AudioContext | null {
  if (!soundEnabled()) return null;
  const AC =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/**
 * Short synthesized flowing-water swoosh with a few droplet blips.
 * Only called from user-gesture navigation, never on page load.
 */
export function playWaterTransition(dur = 2.1, level = 0.55) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ac = getCtx();
  if (!ac) return;

  const now = ac.currentTime;

  const master = ac.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(level, now + 0.35);
  master.gain.setValueAtTime(level, now + dur * 0.6);
  master.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  master.connect(ac.destination);
  active.add(master);
  window.setTimeout(() => active.delete(master), dur * 1000);

  // Flowing body: white noise through a slowly moving bandpass filter.
  const buffer = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  const noise = ac.createBufferSource();
  noise.buffer = buffer;

  const bandpass = ac.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.Q.value = 0.85;
  bandpass.frequency.setValueAtTime(450, now);
  bandpass.frequency.linearRampToValueAtTime(1350, now + dur * 0.4);
  bandpass.frequency.linearRampToValueAtTime(650, now + dur * 0.9);

  const lowpass = ac.createBiquadFilter();
  lowpass.type = "lowpass";
  lowpass.frequency.value = 3800;

  noise.connect(bandpass);
  bandpass.connect(lowpass);
  lowpass.connect(master);
  noise.start(now);
  noise.stop(now + dur);

  // Gentle droplet blips scattered over the swoosh.
  [0.16, 0.38, 0.55, 0.78, 0.95].forEach((offset) => {
    if (offset > dur - 0.15) return;
    const osc = ac.createOscillator();
    osc.type = "sine";
    const f = 850 + Math.random() * 950;
    osc.frequency.setValueAtTime(f, now + offset);
    osc.frequency.exponentialRampToValueAtTime(f * 0.6, now + offset + 0.08);

    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, now + offset);
    g.gain.exponentialRampToValueAtTime(0.05, now + offset + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.09);

    osc.connect(g);
    g.connect(master);
    osc.start(now + offset);
    osc.stop(now + offset + 0.1);
  });
}
