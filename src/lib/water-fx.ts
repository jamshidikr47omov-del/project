export const COVER_MS = 850;
export const HOLD_MS = 200;
export const DRAIN_MS = 950;
export const FALL_TOTAL = COVER_MS + HOLD_MS + DRAIN_MS;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const rnd = (i: number) => Math.abs(Math.sin(i * 127.1) * 43758.5453) % 1;

function puff(c: CanvasRenderingContext2D, x: number, y: number, r: number, a: number) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(235,250,255,${a})`);
  g.addColorStop(1, "rgba(200,232,250,0)");
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}

/** One frame of the full-screen waterfall, t in ms. */
export function drawWaterfall(c: CanvasRenderingContext2D, W: number, H: number, t: number) {
  c.clearRect(0, 0, W, H);
  const head = Math.pow(clamp(t / COVER_MS), 1.7) * (H + 260) - 90;
  const tail = Math.pow(clamp((t - COVER_MS - HOLD_MS) / DRAIN_MS), 1.6) * (H + 300) - 160;
  const step = W < 700 ? 9 : 12;
  const wob = (x: number, s: number) =>
    Math.sin(x * 0.021 + t * 0.006 + s) * 22 + Math.sin(x * 0.067 - t * 0.011 + s) * 12 + rnd(x + s) * 28;
  const top = (x: number) => tail + wob(x, 4);
  const bottom = (x: number) => head + wob(x, 1);

  c.save();
  c.beginPath();
  c.moveTo(0, top(0));
  for (let x = step; x <= W + step; x += step) c.lineTo(x, top(x));
  for (let x = W + step; x >= 0; x -= step) c.lineTo(x, bottom(x));
  c.closePath();
  const body = c.createLinearGradient(0, 0, 0, H);
  body.addColorStop(0, "#06223c");
  body.addColorStop(0.5, "#0b4a6f");
  body.addColorStop(1, "#08304f");
  c.fillStyle = body;
  c.fill();
  c.clip();
  // Falling strands at three depths
  c.lineCap = "round";
  const n = Math.round(W / 5);
  for (let i = 0; i < n; i++) {
    const depth = 1 + (i % 3);
    const len = 60 + rnd(i + 2) * 190 * depth * 0.6;
    const x = rnd(i) * W;
    const y = ((rnd(i + 1) * H + t * (0.55 + depth * 0.35)) % (H + len * 2)) - len;
    const g = c.createLinearGradient(0, y, 0, y + len);
    g.addColorStop(0, "rgba(190,232,255,0)");
    g.addColorStop(1, `rgba(215,242,255,${0.1 + depth * 0.09})`);
    c.strokeStyle = g;
    c.lineWidth = depth * (0.8 + rnd(i + 3) * 1.8);
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + Math.sin(t * 0.004 + i) * 7, y + len / 2, x, y + len);
    c.stroke();
  }
  c.restore();

  // Foam on both edges, droplets ahead of the front, mist at impact
  for (let x = 0, i = 0; x <= W; x += step * 2, i++) {
    puff(c, x, bottom(x) - 8, 24 + rnd(i) * 34, 0.55);
    puff(c, x, top(x) + 6, 18 + rnd(i + 9) * 26, 0.3);
    const fall = (rnd(i + 5) * 190 + t * 0.35) % 190;
    c.fillStyle = `rgba(200,236,255,${0.8 * (1 - fall / 190)})`;
    c.beginPath();
    c.ellipse(x + rnd(i + 7) * 20, bottom(x) + fall, 1.6 + rnd(i) * 1.8, 4 + rnd(i + 3) * 6, 0, 0, Math.PI * 2);
    c.fill();
  }
  const impact = clamp((head - H * 0.7) / (H * 0.3)) * (1 - clamp((tail - H * 0.4) / (H * 0.6)));
  for (let i = 0; i < 14; i++)
    puff(c, rnd(i) * W, H - rnd(i + 1) * 60 + Math.sin(t * 0.005 + i) * 14, 70 + rnd(i + 2) * 90, 0.26 * impact);
}

/** One frame of a splash bursting from the centre, p from 0 to 1. */
export function drawSplash(c: CanvasRenderingContext2D, W: number, H: number, p: number) {
  c.clearRect(0, 0, W, H);
  if (p >= 1) return;
  const R = Math.hypot(W, H) / 2;
  const e = 1 - Math.pow(1 - p, 2);
  const fade = 1 - p;
  for (let i = 0; i < 70; i++) {
    const a = (i / 70) * Math.PI * 2;
    const r = e * R * (0.88 + rnd(i) * 0.3);
    const x = W / 2 + Math.cos(a) * r;
    const y = H / 2 + Math.sin(a) * r + p * p * 70;
    puff(c, x, y, 14 + rnd(i + 1) * 36, 0.6 * fade);
    c.strokeStyle = `rgba(215,242,255,${0.85 * fade})`;
    c.lineWidth = 1 + rnd(i + 2) * 3;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + Math.cos(a) * 34 * rnd(i + 3), y + Math.sin(a) * 34 * rnd(i + 3));
    c.stroke();
  }
}

export function fitCanvas(el: HTMLCanvasElement, W: number, H: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, W < 700 ? 1.25 : 1.75);
  el.width = W * dpr;
  el.height = H * dpr;
  const c = el.getContext("2d");
  c?.setTransform(dpr, 0, 0, dpr, 0, 0);
  return c;
}
