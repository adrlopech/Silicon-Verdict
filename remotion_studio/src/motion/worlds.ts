/**
 * The WORLD of a look: the living picture behind the whole video. Fifteen of them, one per look, each a different place and not a different blue.
 * They are plain canvas drawings of an instant (no state, no DOM, no clock), so the same file paints a frame of a video in Remotion and, compiled to docs/worlds.js
 * by scripts/make_look_frames.py, the live ring of looks on the website, where the pointer moves the light, the planet, the plasma...
 *
 * Units: the picture is always 1920 tall and `w` wide (1080 in a video, more on a wide screen). Quiet zone: the headline sits between y = 380 and y = 860, so what is bright or busy stays below it or at the edges.
 */
export interface WorldState {
  t: number; // seconds
  hit?: number; // seconds since the last blow (a scene cut in a video, a click on the web)
  n?: number; // how many blows so far
  hx?: number; // where it landed
  hy?: number;
  px?: number; // the pointer; without one the light wanders by itself
  py?: number;
  calm?: number; // 0 to 1: how much the middle of the picture steps back (a scene that fills it with a table, a list, bars...)
  quiet?: number; // 0 to 1: how much of the quiet zone behind the headline is kept (1 in a video, little on the web, where only a card carries text)
  captions?: boolean; // keep a quiet strip for the subtitles
  light?: boolean; // the light variant that a scene of a dark look may ask for
}
interface Pal { a: string; b: string; bg: string; bg2: string; hi: string; light: boolean }
interface S { t: number; hit: number; n: number; hx: number; hy: number; px: number; py: number; kick: number; ring: (x: number, y: number) => number }
type Ctx = CanvasRenderingContext2D;
type World = (c: Ctx, w: number, s: S, p: Pal) => void;

export const PALETTE: Record<string, [string, string, string, string]> = {
  // accent, second accent, background, the background further down
  obsidian: ['#00F0FF', '#007AFF', '#05070C', '#07131F'],
  ocean: ['#4DC3FF', '#0A4DFF', '#030B1F', '#06276B'],
  indigo: ['#8FA8FF', '#3B3FF0', '#060921', '#14145A'],
  cobalt: ['#9BE8FF', '#4C8DFF', '#0B2CC4', '#061552'],
  glass: ['#7CC8FF', '#4A6BFF', '#040A1C', '#0A1E58'],
  paper: ['#0A5CFF', '#00B3FF', '#EAF2FF', '#D6E6FF'],
  ice: ['#E4F1FF', '#5E9BEA', '#050B16', '#143C70'],
  blueprint: ['#A6DCFF', '#2F6BFF', '#0B3080', '#06193F'],
  neon: ['#5CF2FF', '#1E6BFF', '#04060F', '#060B26'],
  midnight: ['#9CC4FF', '#2B5BFF', '#030617', '#12297A'],
  steel: ['#6FB7FF', '#3A5F8F', '#07101C', '#14283F'],
  electric: ['#2DA8FF', '#0B3BFF', '#02061E', '#07145A'],
  frost: ['#BFE3FF', '#4C86F2', '#081430', '#17458C'],
  deepsea: ['#35D0FF', '#0A5AA8', '#043A5E', '#010B16'],
  studio: ['#1F5BFF', '#0B0B0F', '#F5F5F2', '#F5F5F2'],
};

const TAU = Math.PI * 2;
const H = 1920;
const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const mod = (a: number, n: number) => ((a % n) + n) % n;
const sat = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (v: number) => { const x = sat(v); return x * x * (3 - 2 * x); };
const rgbOf: Record<string, string> = {};
const col = (hex: string, alpha: number) => {
  const k = rgbOf[hex] ?? (rgbOf[hex] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(','));
  return `rgba(${k},${alpha < 0.002 ? 0 : alpha > 1 ? 1 : Math.round(alpha * 1000) / 1000})`;
};
const mix = (h1: string, h2: string, k: number) => {
  const q = sat(k);
  return '#' + [1, 3, 5].map((i) => Math.round(parseInt(h1.slice(i, i + 2), 16) * (1 - q) + parseInt(h2.slice(i, i + 2), 16) * q).toString(16).padStart(2, '0')).join('');
};
const sky = (c: Ctx, w: number, stops: [number, string][]) => {
  const g = c.createLinearGradient(0, 0, 0, H);
  stops.forEach(([o, k]) => g.addColorStop(o, k));
  c.fillStyle = g;
  c.fillRect(0, 0, w, H);
};
const glow = (c: Ctx, x: number, y: number, r: number, hex: string, alpha: number) => {
  if (alpha < 0.004 || r <= 0) return;
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col(hex, alpha));
  g.addColorStop(0.45, col(hex, alpha * 0.36));
  g.addColorStop(1, col(hex, 0));
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
};
const disc = (c: Ctx, x: number, y: number, r: number) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); };
/** A line drawn as light: a wide faint stroke, a middle one and a thin bright core. */
const tube = (c: Ctx, hex: string, core: string, width: number, alpha: number) => {
  c.strokeStyle = col(hex, alpha * 0.16); c.lineWidth = width * 5; c.stroke();
  c.strokeStyle = col(hex, alpha * 0.5); c.lineWidth = width * 2; c.stroke();
  c.strokeStyle = col(core, alpha); c.lineWidth = width; c.stroke();
};

/** Volcanic glass: a faceted black wall, lit by a lamp that wanders over it. */
const obsidian: World = (c, w, s, p) => {
  sky(c, w, [[0, p.bg], [1, p.bg2]]);
  const q = 168, nx = Math.ceil(w / q) + 3, ny = 15;
  const v: number[][] = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const k = i * 31 + j * 17;
    v.push([(i - 1 + (j % 2) * 0.5) * q + (rnd(k) - 0.5) * 92, (j - 1) * 150 + (rnd(k + 0.3) - 0.5) * 84, rnd(k + 0.7) * 120 + Math.sin(s.t * 0.8 + k) * 34]);
  }
  c.lineJoin = 'round';
  const tri = (a: number[], b: number[], d: number[]) => {
    const x = (a[0] + b[0] + d[0]) / 3, y = (a[1] + b[1] + d[1]) / 3, z = (a[2] + b[2] + d[2]) / 3;
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let mx = uy * vz - uz * vy, my = uz * vx - ux * vz, mz = ux * vy - uy * vx;
    const m = Math.hypot(mx, my, mz) * (mz < 0 ? -1 : 1) || 1; mx /= m; my /= m; mz /= m;
    const lx = s.px - x, ly = s.py - y, lz = 330 - z, d2 = lx * lx + ly * ly, l = Math.sqrt(d2 + lz * lz);
    const near = 1 / (1 + d2 / 420000), dif = Math.max(0, (mx * lx + my * ly + mz * lz) / l), r = s.ring(x, y);
    const lum = Math.pow(dif, 2.4) * near * 1.15 + r * 0.5 + 0.06 + rnd(x | 0) * 0.02;
    c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.closePath();
    c.fillStyle = lum < 0.5 ? mix(p.bg, p.b, lum * 1.5) : mix(mix(p.bg, p.b, 0.75), p.a, (lum - 0.5) * 1.3);
    c.fill();
    c.strokeStyle = col(p.a, 0.07 + near * 0.5 * dif + r * 0.6); c.lineWidth = 2; c.stroke();
  };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = v[j * nx + i], b = v[j * nx + i + 1], d = v[(j + 1) * nx + i], e = v[(j + 1) * nx + i + 1];
    if (j % 2) { tri(a, b, e); tri(a, e, d); } else { tri(a, b, d); tri(b, e, d); }
  }
};

/** Open sea at night: rows of waves rolling in under a huge moon, whose track of light follows you. */
const ocean: World = (c, w, s, p) => {
  const hz = 1190, mx = w / 2 + (s.px - w / 2) * 0.16;
  sky(c, w, [[0, p.bg], [0.56, p.bg2], [1, p.bg]]);
  c.fillStyle = col(p.a, 0.7);
  for (let i = 0; i < 70; i++) { const r = 1.5 + rnd(i) * 2.6; c.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(s.t * (0.5 + rnd(i + 0.2)) + i)); c.fillRect(rnd(i + 0.4) * w, rnd(i + 0.6) * 1000, r, r); }
  c.globalAlpha = 1;
  glow(c, mx, hz - 40, 900, p.b, 0.9);
  const g = c.createLinearGradient(0, hz - 350, 0, hz + 80);
  g.addColorStop(0, p.hi); g.addColorStop(0.45, p.a); g.addColorStop(1, p.b);
  c.fillStyle = g; c.beginPath(); disc(c, mx, hz - 40, 310); c.fill();
  for (let j = 0; j < 24; j++) {
    const z = j / 23, y0 = hz + Math.pow(z, 1.7) * 800, amp = 8 + z * 74, len = 90 + z * 330;
    const wave = (x: number) => {
      const r = s.ring(x, y0);
      return y0 + (Math.sin(x / len + s.t * (1.5 - z * 0.4) + j * 1.7) * 0.6 + Math.sin(x / (len * 0.43) - s.t * 1.2 + j * 2.3) * 0.4) * amp - r * (30 + z * 90);
    };
    const step = 24 + z * 22;
    c.beginPath(); c.moveTo(-20, H + 20);
    for (let x = -20; x <= w + step; x += step) c.lineTo(x, wave(x));
    c.lineTo(w + 40, H + 20); c.closePath();
    c.fillStyle = mix(mix(p.b, p.bg, 0.2), p.bg, 0.25 + z * 0.7); c.fill();
    const track = 150 + z * 330, lx = mx + (s.px - mx) * z * 0.55, lg = c.createLinearGradient(lx - track, 0, lx + track, 0);
    lg.addColorStop(0, col(p.a, 0.2)); lg.addColorStop(0.5, col(p.hi, 0.95)); lg.addColorStop(1, col(p.a, 0.2));
    c.beginPath();
    for (let x = -20; x <= w + step; x += step) { if (x < 0) c.moveTo(x, wave(x)); else c.lineTo(x, wave(x)); }
    c.strokeStyle = lg; c.lineWidth = 1.6 + z * 3.4; c.stroke();
  }
};

/** A ringed planet: hundreds of blocks in orbit, the disc tilting towards the pointer. */
const indigo: World = (c, w, s, p) => {
  sky(c, w, [[0, p.bg], [0.62, p.bg2], [1, p.bg]]);
  const cx = w / 2, cy = 1120, R = 300, tilt = 0.3 + (s.py / H - 0.5) * 0.34, roll = -0.34 + (s.px / w - 0.5) * 0.3;
  c.fillStyle = p.a;
  for (let i = 0; i < 90; i++) { c.globalAlpha = 0.15 + rnd(i) * 0.5; const r = 2 + rnd(i + 0.1) * 3; c.fillRect(mod(rnd(i + 0.3) * w - s.t * (4 + rnd(i) * 14), w), rnd(i + 0.7) * H, r, r); }
  c.globalAlpha = 1;
  glow(c, cx, cy, 980, p.b, 0.85);
  const cr = Math.cos(roll), sr = Math.sin(roll), N = 760;
  const belt = (front: boolean) => {
    for (let i = 0; i < N; i++) {
      const band = i % 5 === 0 ? 1 : 0, r = band ? 700 + rnd(i) * 60 : 400 + Math.pow(rnd(i), 0.8) * 250;
      const a = rnd(i + 0.5) * TAU + s.t * (170 / r) * 0.9 + s.kick * 0.5;
      const sn = Math.sin(a);
      if (sn > 0 !== front) continue;
      const push = 1 + s.kick * 0.22 * rnd(i + 0.9), x = Math.cos(a) * r * push, y = sn * r * tilt * push + (rnd(i + 0.2) - 0.5) * 12;
      const z = 7 + rnd(i + 0.8) * 13 * (1 + sn * 0.4);
      c.save(); c.translate(cx + x * cr - y * sr, cy + x * sr + y * cr); c.rotate(a * 2 + i);
      c.fillStyle = i % 3 ? p.a : i % 2 ? p.b : p.hi; c.globalAlpha = (front ? 0.95 : 0.5) * (0.45 + rnd(i + 0.6) * 0.55);
      c.fillRect(-z / 2, -z / 2, z, z); c.restore();
    }
    c.globalAlpha = 1;
  };
  belt(false);
  const g = c.createRadialGradient(cx - 130 + (s.px / w - 0.5) * 120, cy - 150, 20, cx, cy, R);
  g.addColorStop(0, p.hi); g.addColorStop(0.28, p.a); g.addColorStop(0.72, p.b); g.addColorStop(1, p.bg);
  c.save(); c.beginPath(); disc(c, cx, cy, R); c.fillStyle = g; c.fill(); c.clip();
  c.translate(cx, cy); c.rotate(roll);
  for (let i = 0; i < 9; i++) { c.fillStyle = col(i % 2 ? p.bg : p.hi, 0.1); c.beginPath(); c.ellipse(Math.sin(s.t * 0.4 + i) * 26, -R + 40 + i * 66, R * 1.15, 13 + rnd(i) * 22, 0, 0, TAU); c.fill(); }
  c.restore();
  belt(true);
};

/** Pop print: a halftone screen whose dots swell and shrink as big shapes of light pass behind it. */
const cobalt: World = (c, w, s, p) => {
  sky(c, w, [[0, p.bg], [0.5, mix(p.bg, p.bg2, 0.35)], [1, p.bg2]]);
  const q = 46, blobs = [[w * (0.5 + 0.42 * Math.sin(s.t * 0.55)), 1240 + 260 * Math.cos(s.t * 0.42), 560], [w * (0.5 + 0.46 * Math.cos(s.t * 0.38 + 1)), 240 + 170 * Math.sin(s.t * 0.5), 380], [s.px, s.py, 340], [w * (0.5 - 0.4 * Math.cos(s.t * 0.31)), 1760, 480]];
  const lay = [p.b, mix(p.b, p.a, 0.5), p.a];
  const paths = lay.map(() => new Path2D());
  for (let y = 0, j = 0; y < H + q; y += q * 0.866, j++) for (let x = (j % 2) * q * 0.5; x < w + q; x += q) {
    let f = 0.1;
    for (const b of blobs) { const d = ((x - b[0]) ** 2 + (y - b[1]) ** 2) / (b[2] * b[2]); if (d < 1) f += (1 - d) ** 2; }
    f = Math.min(1.12, f + s.ring(x, y) * 0.9);
    f *= 1 - 0.66 * ease((y - 130) / 150) * (1 - ease((y - 880) / 160)); // small dots behind the headline
    const r = f * q * 0.47;
    if (r < 1.5) continue;
    const k = f > 0.84 ? 2 : f > 0.5 ? 1 : 0;
    paths[k].moveTo(x + r, y); paths[k].arc(x, y, r, 0, TAU);
  }
  paths.forEach((q2, i) => { c.fillStyle = col(lay[i], i === 2 ? 0.95 : 0.85); c.fill(q2); });
};

/** Glass marbles floating over ribbons of light: each one shows the ribbons upside down, as a real sphere does. */
const glass: World = (c, w, s, p) => {
  const ribbons = (inside = false) => {
    if (inside) { c.fillStyle = mix(p.bg2, p.b, 0.3); c.fillRect(-w * 2, -H, w * 5, H * 3); } else sky(c, w, [[0, p.bg], [0.55, p.bg2], [1, p.bg]]);
    for (let i = 0; i < 6; i++) {
      const y = 180 + i * 330 + Math.sin(s.t * 0.4 + i) * 60, hx = i % 2 ? p.a : p.b;
      c.beginPath(); c.moveTo(-w * 2, y + 260); c.lineTo(-60, y + 260);
      c.bezierCurveTo(w * 0.3, y - 260 + Math.sin(s.t * 0.7 + i * 2) * 160, w * 0.65, y + 420 + Math.cos(s.t * 0.6 + i) * 160, w + 60, y - 120); c.lineTo(w * 3, y - 120);
      c.strokeStyle = col(hx, 0.2 + (i % 3) * 0.08); c.lineWidth = 120 - i * 9; c.stroke();
      c.strokeStyle = col(p.hi, 0.16); c.lineWidth = 3; c.stroke();
    }
  };
  ribbons();
  const many = Math.max(8, Math.round(w / 150));
  for (let i = 0; i < many; i++) {
    const r = 74 + Math.pow(rnd(i + 3), 1.6) * 210;
    let x = ((i + 0.5) / many) * w * 1.1 - w * 0.05 + Math.sin(s.t * (0.3 + rnd(i) * 0.3) + i * 2) * 90;
    let y = mod(rnd(i + 0.4) * 2300 - s.t * (26 + rnd(i + 0.8) * 34), 2300) - 190;
    if (y > 300 && y < 880) x += (x < w / 2 ? -1 : 1) * Math.sin(((y - 300) / 580) * Math.PI) * 170; // they float round the headline
    const dx = x - s.px, dy = y - s.py, d = Math.hypot(dx, dy) || 1, away = Math.max(0, 1 - d / 520) * 120 + s.ring(x, y) * 70;
    x += (dx / d) * away; y += (dy / d) * away;
    c.save(); c.beginPath(); disc(c, x, y, r); c.clip();
    c.translate(x, y); c.scale(-0.62, -0.62); c.translate(-x, -y); ribbons(true); c.restore();
    const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    g.addColorStop(0, col(p.hi, 0.3)); g.addColorStop(0.35, col(p.a, 0.1)); g.addColorStop(0.8, col(p.b, 0.2)); g.addColorStop(1, col(p.a, 0.62));
    c.fillStyle = g; c.beginPath(); disc(c, x, y, r); c.fill();
    c.strokeStyle = col(p.hi, 0.5); c.lineWidth = 2.5; c.stroke();
    c.lineCap = 'round'; c.strokeStyle = col(p.hi, 0.9); c.lineWidth = r * 0.07; c.beginPath(); c.arc(x, y, r * 0.8, -2.5, -1.8); c.stroke();
    c.strokeStyle = col(p.hi, 0.35); c.lineWidth = r * 0.04; c.beginPath(); c.arc(x, y, r * 0.84, 0.5, 1.4); c.stroke();
  }
};

/** Cut paper: sheets of blue stacked like hills, each with its shadow on the one behind, and a paper plane looping over them. */
const paper: World = (c, w, s, p) => {
  sky(c, w, [[0, p.bg], [1, p.bg2]]);
  c.fillStyle = 'rgba(10,60,160,0.13)';
  for (let y = 24; y < 1300; y += 48) for (let x = 24; x < w; x += 48) { const r = 2.6 + s.ring(x, y) * 9; c.beginPath(); disc(c, x, y, r); c.fill(); }
  const lx = (s.px / w - 0.5) * 34;
  const sheet = (top: boolean, base: number, i: number, fill: string) => {
    const f = (x: number) => base + (top ? -1 : 1) * -(Math.sin(x / (230 + i * 40) + i * 1.9 + s.t * (0.42 + i * 0.07)) * 62 + Math.sin(x / (110 + i * 17) - s.t * 0.5 + i) * 24) * (1 - i * 0.05) - s.ring(x, base) * 60;
    const trace = (dx: number, dy: number) => {
      c.beginPath(); c.moveTo(-60, top ? -60 : H + 60);
      for (let x = -60; x <= w + 60; x += 30) c.lineTo(x + dx, f(x) + dy);
      c.lineTo(w + 60, top ? -60 : H + 60); c.closePath();
    };
    c.fillStyle = 'rgba(6,34,100,0.07)';
    for (const k of [26, 15, 7]) { trace(lx * k * 0.03, top ? k : -k); c.fill(); }
    trace(0, 0); c.fillStyle = fill; c.fill();
  };
  ['#C4DAFF', '#9CC2FF', '#6BA2FF'].forEach((k, i) => sheet(true, 236 - i * 74, i, k));
  const u = mod(s.t / 9, 1) * TAU, bx = w / 2 + Math.sin(u) * (w / 2 - 110), by = 1130 + Math.sin(u * 2) * 130, d = 0.02;
  const ang = Math.atan2(Math.sin((u + d) * 2) * 130 - Math.sin(u * 2) * 130, (Math.sin(u + d) - Math.sin(u)) * (w / 2 - 110));
  c.setLineDash([4, 22]); c.lineCap = 'round'; c.strokeStyle = col(p.a, 0.4); c.lineWidth = 6; c.beginPath();
  for (let i = 0; i <= 26; i++) { const q = u - i * 0.05 - 0.1; c.lineTo(w / 2 + Math.sin(q) * (w / 2 - 110), 1130 + Math.sin(q * 2) * 130); }
  c.stroke(); c.setLineDash([]);
  c.save(); c.translate(bx, by); c.rotate(ang); if (Math.cos(ang) < 0) c.scale(1, -1);
  const face = (k: string, pts: number[]) => { c.fillStyle = k; c.beginPath(); for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); };
  face('rgba(6,34,100,0.12)', [84, 26, -64, -34, -64, 70]); face('#FFFFFF', [84, 0, -70, -58, -40, -4]); face('#8FB8FF', [84, 0, -40, -4, -52, 34]); face('#D9E7FF', [84, 0, -40, -4, -78, 14]);
  c.restore();
  ['#DCE9FF', '#BBD5FF', '#8DB8FF', '#4F8FFF', '#0A5CFF', '#0746C9'].forEach((k, i) => sheet(false, 1330 + i * 98, i, k));
};

/** A snow crystal as tall as the screen that keeps growing its branches, with light running along them. */
const ice: World = (c, w, s, p) => {
  sky(c, w, [[0, p.bg], [0.6, p.bg2], [1, p.bg]]);
  const crystal = (x: number, y: number, R: number, turn: number, seed: number, alpha: number) => {
    const grow = 0.9 + 0.1 * Math.sin(s.t * 0.9 + seed), run = mod(s.t * 0.42 + seed * 0.3, 1.5);
    const lit = (k: number) => Math.exp(-(((k - run) * 7) ** 2)) + s.kick * 0.7;
    c.save(); c.translate(x, y); c.rotate(turn); c.lineCap = 'round';
    for (let a = 0; a < 6; a++) {
      c.save(); c.rotate((a * TAU) / 6);
      for (let i = 0; i < 9; i++) {
        const k0 = i / 9, k1 = (i + 1) / 9, l = lit(k0);
        c.strokeStyle = col(p.a, alpha * (0.5 + l * 0.5)); c.lineWidth = R * 0.018 * (1.3 - k0) + l * 3;
        c.beginPath(); c.moveTo(R * k0 * grow, 0); c.lineTo(R * k1 * grow, 0); c.stroke();
        if (i < 1) continue;
        const bl = R * (0.1 + 0.27 * Math.sin(k0 * Math.PI) * (0.6 + rnd(i + seed) * 0.6)) * grow;
        for (const m of [-1, 1]) {
          c.save(); c.translate(R * k0 * grow, 0); c.rotate((m * Math.PI) / 3);
          c.beginPath(); c.moveTo(0, 0); c.lineTo(bl, 0);
          for (const q of [0.42, 0.7]) for (const e of [-1, 1]) { c.moveTo(bl * q, 0); c.lineTo(bl * q + bl * 0.16, e * bl * 0.27); }
          c.stroke(); c.restore();
        }
      }
      c.fillStyle = col(p.b, alpha * 0.28); c.strokeStyle = col(p.a, alpha * 0.6); c.lineWidth = 3;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(R * 0.26, -R * 0.15); c.lineTo(R * 0.36, 0); c.lineTo(R * 0.26, R * 0.15); c.closePath(); c.fill(); c.stroke();
      c.restore();
    }
    c.restore();
  };
  const par = (s.px / w - 0.5) * 60;
  glow(c, w / 2, 1140, 900, p.b, 0.55);
  crystal(w / 2 + par * 0.5, 1140, 720, s.t * 0.09 + (s.px / w - 0.5) * 0.5, 0, 0.62);
  crystal(w - 60 + par, 130, 330, -s.t * 0.14, 1.3, 0.4);
  crystal(50 + par * 1.4, 1790, 270, s.t * 0.18, 2.1, 0.5);
  for (let i = 0; i < 80; i++) {
    const z = 0.4 + rnd(i) * 1.5;
    c.fillStyle = col(p.hi, 0.25 + z * 0.3); c.beginPath();
    disc(c, mod(rnd(i + 0.2) * w + Math.sin(s.t * 0.8 + i) * 34 + par * z * 2, w), mod(rnd(i + 0.6) * H + s.t * 62 * z, H + 40) - 20, 2 + z * 3.2); c.fill();
  }
};

/** A drawing board: the plan of a PC tower turning in three dimensions, measured as it turns. */
const blueprint: World = (c, w, s, p) => {
  sky(c, w, [[0, p.bg], [1, p.bg2]]);
  const grid = (q: number, a: number, lw: number) => { c.beginPath(); for (let x = (w / 2) % q; x < w; x += q) { c.moveTo(x, 0); c.lineTo(x, H); } for (let y = 0; y < H; y += q) { c.moveTo(0, y); c.lineTo(w, y); } c.strokeStyle = col(p.hi, a); c.lineWidth = lw; c.stroke(); };
  grid(30, 0.06, 1); grid(150, 0.15, 2);
  const ry = s.t * 0.42 + (s.px / w - 0.5) * 1.6, rx = -0.24 + (s.py / H - 0.5) * 0.5, cy0 = Math.cos(ry), sy0 = Math.sin(ry), cx0 = Math.cos(rx), sx0 = Math.sin(rx), boom = (w < 1500 ? 0.8 : 1) * (1 + s.kick * 0.22);
  const P = (x: number, y: number, z: number): [number, number] => {
    const X = x * cy0 + z * sy0, Z = -x * sy0 + z * cy0, Y = y * cx0 - Z * sx0, ZZ = y * sx0 + Z * cx0, k = 1500 / (1500 + ZZ);
    return [w / 2 + X * k * boom, 1130 + Y * k * boom];
  };
  const line = (pts: number[][], close = false) => { c.beginPath(); pts.forEach((q, i) => { const [x, y] = P(q[0], q[1], q[2]); if (i) c.lineTo(x, y); else c.moveTo(x, y); }); if (close) c.closePath(); };
  const box = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, a: number, lw: number, fill = 0) => {
    const v = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
    c.strokeStyle = col(p.a, a); c.lineWidth = lw;
    for (const f of [[0, 1, 2, 3], [4, 5, 6, 7], [0, 4, 7, 3], [1, 5, 6, 2]]) { line(f.map((i) => v[i]), true); if (fill) { c.fillStyle = col(p.b, fill); c.fill(); } c.stroke(); }
  };
  const fan = (x: number, y: number, z: number, r: number, side: boolean) => {
    const at = (q: number, a: number) => (side ? [x + Math.cos(a) * q, y + Math.sin(a) * q, z] : [x, y + Math.sin(a) * q, z + Math.cos(a) * q]);
    c.strokeStyle = col(p.hi, 0.75); c.lineWidth = 3;
    for (const q of [r, r * 0.24]) { line(Array.from({ length: 28 }, (_, i) => at(q, (i / 28) * TAU)), true); c.stroke(); }
    for (let b = 0; b < 7; b++) { const a = (b / 7) * TAU + s.t * 3.4; line([at(r * 0.24, a), at(r * 0.62, a + 0.28), at(r * 0.94, a + 0.36), at(r * 0.94, a + 0.72), at(r * 0.24, a + 0.5)]); c.stroke(); }
  };
  c.lineJoin = 'round';
  box(-230, -480, -400, 230, 480, 400, 0.9, 4, 0.07);
  box(-200, -300, -330, -180, 260, 250, 0.5, 2.5, 0.12); // board
  box(-180, 40, -330, 60, 120, 230, 0.8, 3, 0.2); // graphics card
  box(-200, 300, -380, 200, 460, 60, 0.6, 2.5, 0.12); // power supply
  for (let i = 0; i < 4; i++) box(-180, -250, 40 + i * 34, -80, 20, 52 + i * 34, 0.6, 2, 0.16); // memory
  fan(0, -300, 400, 140, true); fan(0, 0, 400, 140, true); fan(0, 300, 400, 140, true); fan(-90, -110, -120, 110, false);
  const dim = (a: number[], b: number[], off: number[], tag: string) => {
    const [x0, y0] = P(a[0] + off[0], a[1] + off[1], a[2] + off[2]), [x1, y1] = P(b[0] + off[0], b[1] + off[1], b[2] + off[2]);
    c.strokeStyle = col(p.hi, 0.6); c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1);
    const an = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2;
    for (const [x, y] of [[x0, y0], [x1, y1]]) { c.moveTo(x + Math.cos(an) * 18, y + Math.sin(an) * 18); c.lineTo(x - Math.cos(an) * 18, y - Math.sin(an) * 18); }
    c.stroke(); c.font = '500 26px "JetBrains Mono", Menlo, monospace'; c.textAlign = 'center'; c.fillStyle = col(p.hi, 0.75); c.fillText(tag, (x0 + x1) / 2 + Math.cos(an) * 34, (y0 + y1) / 2 + Math.sin(an) * 34);
  };
  dim([230, -480, 400], [230, 480, 400], [70, 0, 0], '480'); dim([-230, 480, 400], [230, 480, 400], [0, 80, 0], '230'); dim([230, 480, -400], [230, 480, 400], [0, 80, 0], '400');
};

/** A tunnel of neon frames flying past; the vanishing point leans towards the pointer. */
const neon: World = (c, w, s, p) => {
  sky(c, w, [[0, p.bg], [1, p.bg2]]);
  const N = 13, vx = w / 2 + (s.px - w / 2) * 0.24, vy = 1010 + (s.py - 960) * 0.16, go = s.t * 0.75 + (s.hit < 4 ? (1 - s.kick) * 0.9 : 0.9) + s.n * 0.9;
  glow(c, vx, vy, 620, p.b, 0.9);
  const at = (z: number) => { const k = 0.62 / (z + 0.14); return { x: vx + (w / 2 - vx) * Math.min(1, k * 0.5), y: vy + (960 - vy) * Math.min(1, k * 0.5), hw: 330 * k * Math.max(1, w / 1300), hh: 560 * k }; };
  const corner = (z: number) => { const q = at(z); return [[q.x - q.hw, q.y - q.hh], [q.x + q.hw, q.y - q.hh], [q.x + q.hw, q.y + q.hh], [q.x - q.hw, q.y + q.hh]]; };
  const far = corner(3.1), nearC = corner(0.02);
  c.beginPath(); for (let i = 0; i < 4; i++) { c.moveTo(far[i][0], far[i][1]); c.lineTo(nearC[i][0], nearC[i][1]); }
  c.strokeStyle = col(p.b, 0.55); c.lineWidth = 3; c.stroke();
  for (let i = N - 1; i >= 0; i--) {
    const id = Math.floor(go) + i, z = ((i + 1 - (go % 1)) / N) * 3.1, q = at(z), near = sat(1 - z / 3.1);
    const tw = id % 6 === 2 ? 0.55 + 0.45 * Math.sin(s.t * 5 + id) ** 2 : 1, a = Math.min(1, 0.12 + near * 1.1) * tw * sat(z * 7) + s.kick * 0.3 * near;
    c.beginPath(); c.roundRect(q.x - q.hw, q.y - q.hh, q.hw * 2, q.hh * 2, Math.min(q.hw, q.hh) * 0.24);
    tube(c, id % 3 === 1 ? p.b : p.a, id % 3 === 1 ? p.a : p.hi, 1.5 + near * near * 9, a);
  }
};

/** The city from a high window: towers with their lights going on and off, slow traffic, a comet now and then. */
const midnight: World = (c, w, s, p) => {
  sky(c, w, [[0, p.bg], [0.72, p.bg2], [1, p.b]]);
  c.fillStyle = p.a;
  for (let i = 0; i < 80; i++) { c.globalAlpha = 0.2 + 0.5 * Math.abs(Math.sin(s.t * (0.4 + rnd(i)) + i)); const r = 1.6 + rnd(i + 0.4) * 2.8; c.fillRect(rnd(i + 0.2) * w, rnd(i + 0.7) * 1150, r, r); }
  c.globalAlpha = 1;
  const mt = mod(s.t, 5.2) / 1.5;
  if (mt < 1) { const k = Math.floor(s.t / 5.2), x = w * (0.95 - rnd(k) * 0.3) - mt * w * 0.8, y = 90 + rnd(k + 0.3) * 160 + mt * 330, g = c.createLinearGradient(x, y, x + 330, y - 130); g.addColorStop(0, col(p.hi, 0.95 * (1 - mt))); g.addColorStop(1, col(p.a, 0)); c.strokeStyle = g; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 330, y - 130); c.stroke(); }
  const par = (s.px / w - 0.5) * -90;
  glow(c, w / 2, 1500, 1000, p.b, 0.7);
  for (let L = 0; L < 3; L++) {
    const bw = 104 + L * 46, move = par * (0.4 + L * 0.5) - s.t * (7 + L * 9), first = Math.floor(-move / bw) - 1, count = Math.ceil(w / bw) + 3;
    const body = new Path2D(), on = new Path2D(), warm = new Path2D(), cw = 11 + L * 4, gap = cw * 1.9;
    for (let i = first; i < first + count; i++) {
      const id = i * 7 + L * 101, x = i * bw + move, tall = 300 + rnd(id) * (420 - L * 60), y = 1390 + L * 190 - tall * (1 - L * 0.12), bb = bw - 8;
      body.rect(x, y, bb, H - y);
      if (rnd(id + 0.1) > 0.6) body.rect(x + bb / 2 - 3, y - 70, 6, 72);
      if (rnd(id + 0.2) > 0.7) body.rect(x + bb * 0.2, y - 26, bb * 0.6, 28);
      for (let r = 0; r < 17; r++) for (let q = 0; q * gap < bb - gap; q++) {
        const h = id * 13 + r * 3.1 + q * 0.37, slow = Math.floor(s.t * 0.5 + rnd(h + 0.5) * 9);
        if (rnd(h + slow * 0.77) < 0.56 - s.ring(x, y + r * gap) * 0.5) continue;
        (rnd(h + 0.9) > 0.8 ? warm : on).rect(x + gap * 0.55 + q * gap, y + 24 + r * gap * 1.25, cw, cw * 1.4);
      }
    }
    c.fillStyle = mix(mix(p.bg2, p.b, 0.25), p.bg, 0.35 + L * 0.3); c.fill(body);
    c.fillStyle = col(p.a, 0.3 + L * 0.26); c.fill(on);
    c.fillStyle = col(p.light ? p.b : '#FFE3A1', 0.4 + L * 0.25); c.fill(warm);
  }
  for (let i = 0; i < 9; i++) glow(c, mod(rnd(i) * w * 1.3 + s.t * (i % 2 ? 26 : -34) + par * 2, w + 300) - 150, 1740 + rnd(i + 0.4) * 170, 60 + rnd(i + 0.6) * 90, i % 3 ? p.a : p.hi, 0.6);
};

/** A machine: trains of steel gears that really mesh, turning at the speed their teeth allow. */
const steel: World = (c, w, s, p) => {
  sky(c, w, [[0, p.bg], [0.6, p.bg2], [1, p.bg]]);
  c.beginPath(); for (let y = 0; y < H; y += 9) { c.moveTo(0, y); c.lineTo(w, y); } c.strokeStyle = col(p.a, 0.035); c.lineWidth = 2; c.stroke();
  const turn = s.t * 0.34 + (s.n + (s.hit < 4 ? 1 - s.kick : 1)) * 0.12;
  const gear = (x: number, y: number, teeth: number, a: number, k: number) => {
    const M = 26, R = (teeth * M) / 2, out = R + M * 0.92, inn = R - M * 1.1, st = TAU / teeth;
    if (x + out < 0 || x - out > w) return;
    c.beginPath();
    for (let i = 0; i < teeth; i++) { const b = a + i * st; for (const [q, r] of [[-0.27, inn], [-0.15, out], [0.15, out], [0.27, inn]]) c.lineTo(x + Math.cos(b + q * st) * r, y + Math.sin(b + q * st) * r); }
    c.closePath();
    const holes = teeth > 17 ? 6 : 0;
    for (let i = 0; i < holes; i++) { const b = a + (i / holes) * TAU, r = R * 0.55; c.moveTo(x + Math.cos(b) * r + R * 0.19, y + Math.sin(b) * r); c.arc(x + Math.cos(b) * r, y + Math.sin(b) * r, R * 0.19, 0, TAU); }
    c.moveTo(x + R * 0.13, y); c.arc(x, y, R * 0.13, 0, TAU);
    const lx = s.px - x, ly = s.py - y, l = Math.hypot(lx, ly) || 1, ux = (lx / l) * R, uy = (ly / l) * R, lit = 0.42 + 0.58 / (1 + (l / 760) ** 2);
    const g = c.createLinearGradient(x + ux, y + uy, x - ux, y - uy), dark = mix(p.bg, p.b, 0.3), top = mix(dark, mix(p.b, p.a, 0.75), lit * (0.8 + k * 0.2));
    g.addColorStop(0, top); g.addColorStop(0.46, mix(dark, p.b, 0.55)); g.addColorStop(0.54, mix(dark, p.b, 0.25)); g.addColorStop(1, dark);
    c.fillStyle = g; c.fill('evenodd'); c.strokeStyle = col(p.a, 0.2 + lit * 0.42); c.lineWidth = 2.5; c.stroke();
    c.beginPath(); disc(c, x, y, R * 0.8); disc(c, x, y, R * 0.27); c.strokeStyle = col(p.a, 0.22); c.lineWidth = 3; c.stroke();
    c.fillStyle = col(p.hi, 0.6); for (let i = 0; i < 5; i++) { const b = a + (i / 5) * TAU + 0.3; c.beginPath(); disc(c, x + Math.cos(b) * R * 0.2, y + Math.sin(b) * R * 0.2, 5); c.fill(); }
  };
  const train = (x: number, y: number, dir: number, sizes: number[], swing: number, seed: number) => {
    let a = turn * dir * (24 / sizes[0]) + seed, i = 0, gx = x, gy = y;
    while (gx < w + 500 && i < 14) {
      const n1 = sizes[i % sizes.length], n2 = sizes[(i + 1) % sizes.length];
      gear(gx, gy, n1, a, i % 2);
      const th = (i % 2 ? -1 : 1) * swing, d = ((n1 + n2) * 26) / 2;
      a = th + Math.PI + Math.PI / n2 - (a - th) * (n1 / n2); // the next gear turns the other way, with a tooth in this one's gap
      gx += Math.cos(th) * d; gy += Math.sin(th) * d; i++;
    }
  };
  train(110, -30, 1, [22, 12, 18], 0.42, 0);
  train(40, 1290, -1, [26, 14, 34, 16], 0.62, 1);
  train(-60, 1850, 1, [18, 30, 13], -0.3, 2);
  for (let i = 0; i < 16; i++) { const k = mod(s.t * 0.7 + rnd(i), 1), o = 1 - k; if (s.hit > 2) break; c.fillStyle = col(p.hi, o * s.kick); c.fillRect(s.hx + Math.cos(i * 2.4) * s.hit * 620 * (0.4 + rnd(i)), s.hy + Math.sin(i * 2.4) * s.hit * 620 * (0.4 + rnd(i)) + s.hit * s.hit * 500, 9, 9); }
};

/** A plasma globe: filaments wander from the core to the glass, and lean to whatever touches it. */
const electric: World = (c, w, s, p) => {
  sky(c, w, [[0, p.bg], [0.6, p.bg2], [1, p.bg]]);
  const cx = w / 2, cy = 1120, R = 640;
  glow(c, cx, cy, 1050, p.b, 0.9);
  const g = c.createRadialGradient(cx, cy, R * 0.6, cx, cy, R);
  g.addColorStop(0, col(p.b, 0)); g.addColorStop(0.86, col(p.b, 0.16)); g.addColorStop(1, col(p.a, 0.42));
  c.fillStyle = g; c.beginPath(); disc(c, cx, cy, R); c.fill(); c.strokeStyle = col(p.a, 0.5); c.lineWidth = 3; c.stroke();
  c.lineCap = 'round'; c.strokeStyle = col(p.hi, 0.4); c.lineWidth = 12; c.beginPath(); c.arc(cx, cy, R * 0.93, -2.55, -2.05); c.stroke();
  const pa = Math.atan2(s.py - cy, s.px - cx), pd = Math.hypot(s.px - cx, s.py - cy), pull = pd < R * 1.5 ? 1 : 0.35;
  const N = 15; c.lineJoin = 'round';
  for (let i = 0; i < N; i++) {
    let a = (i / N) * TAU + s.t * 0.16 + Math.sin(s.t * 0.7 + i * 2.1) * 0.35;
    const d = Math.atan2(Math.sin(pa - a), Math.cos(pa - a)); a += d * Math.exp(-d * d * 1.3) * pull * 0.85;
    const end = R * 0.985, far = Math.abs(d) < 0.7 && pd < R ? Math.max(200, pd) : end;
    const go = (seed: number, from: number, to: number, a0: number, wob: number) => {
      c.beginPath(); let x = 0, y = 0;
      for (let k = 0; k <= 20; k++) {
        const q = k / 20, r = from + (to - from) * q, env = Math.sin(q * Math.PI);
        const off = (Math.sin(q * 9 + s.t * 3.1 + seed * 5) * 0.5 + Math.sin(q * 21 - s.t * 5.3 + seed * 11) * 0.28 + Math.sin(q * 47 + s.t * 9 + seed * 3) * 0.12) * env * wob;
        x = cx + Math.cos(a0) * r - Math.sin(a0) * off; y = cy + Math.sin(a0) * r + Math.cos(a0) * off;
        if (k) c.lineTo(x, y); else c.moveTo(x, y);
      }
      return [x, y];
    };
    const [ex, ey] = go(i, 90, far, a, 120);
    tube(c, i % 3 ? p.a : p.b, p.hi, 2.6 + s.kick * 4, 0.62 + 0.3 * Math.sin(s.t * 2 + i) + s.kick * 0.4);
    glow(c, ex, ey, 90 + s.kick * 120, p.a, 0.8);
    if (i % 2) { go(i + 40, far * 0.45, end, a + 0.24 * Math.sin(s.t + i), 70); tube(c, p.a, p.a, 1.6, 0.45); }
  }
  const core = c.createRadialGradient(cx - 30, cy - 36, 6, cx, cy, 120);
  core.addColorStop(0, '#FFFFFF'); core.addColorStop(0.4, p.a); core.addColorStop(1, p.b);
  glow(c, cx, cy, 330 + s.kick * 160, p.a, 0.85); c.fillStyle = core; c.beginPath(); disc(c, cx, cy, 104 + Math.sin(s.t * 4) * 5 + s.kick * 24); c.fill();
};

/** Northern lights: curtains swaying over a snowed ridge and its lake. */
const frost: World = (c, w, s, p) => {
  sky(c, w, [[0, p.bg], [0.66, p.bg2], [1, p.bg]]);
  c.fillStyle = p.hi;
  for (let i = 0; i < 90; i++) { c.globalAlpha = 0.15 + 0.5 * Math.abs(Math.sin(s.t * (0.4 + rnd(i)) + i)); const r = 1.6 + rnd(i + 0.4) * 2.8; c.fillRect(rnd(i + 0.2) * w, rnd(i + 0.7) * 1200, r, r); }
  c.globalAlpha = 1;
  const lean = (s.px / w - 0.5) * 120, st = 9;
  if (!p.light) c.globalCompositeOperation = 'lighter';
  [[p.a, 1160, 760, 0.3], ['#4FD6FF', 1010, 620, 0.34], [p.b, 1270, 820, 0.42]].forEach(([k, base, tall, a], L) => {
    const g = c.createLinearGradient(0, 0, 0, 1);
    g.addColorStop(0, col(k as string, 0)); g.addColorStop(0.55, col(k as string, 0.35)); g.addColorStop(0.93, col(k as string, 1)); g.addColorStop(1, col(k as string, 0));
    c.fillStyle = g;
    for (let x = -40; x < w + 40; x += st) {
      const q = x / 1000, f = Math.sin(q * 5.2 + s.t * 0.55 + L * 2.2) * 110 + Math.sin(q * 12.4 - s.t * 0.8 + L) * 44;
      const fold = 0.5 + 0.5 * Math.sin(q * 31 + s.t * 1.7 + L * 3 + Math.sin(q * 9 + s.t) * 2), h = (tall as number) * (0.62 + 0.38 * fold) + s.ring(x, base as number) * 260, y = (base as number) + f + lean * Math.sin(q * 3 + L);
      c.save(); c.globalAlpha = (a as number) * (0.3 + 0.7 * fold); c.translate(x, y - h); c.scale(1, h); c.fillRect(0, 0, st + 0.6, 1); c.restore();
    }
  });
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
  const ridge = (x: number, L: number) => { const q = x / 200 + L * 7, i = Math.floor(q), k = q - i; return (rnd(i) * (1 - k) + rnd(i + 1) * k) * (270 - L * 40) + Math.abs(mod(x / 46 + L, 2) - 1) * 26; };
  for (let L = 0; L < 3; L++) {
    const base = 1420 + L * 110, mv = (s.px / w - 0.5) * -30 * (L + 1) + 4000;
    const f = (x: number) => base - ridge(x + mv, L);
    c.beginPath(); c.moveTo(-10, H); for (let x = -10; x <= w + 23; x += 23) c.lineTo(x, f(x)); c.lineTo(w + 23, H); c.closePath();
    const g = c.createLinearGradient(0, base - 280, 0, base + 60);
    g.addColorStop(0, mix(p.hi, p.b, 0.25 + L * 0.25)); g.addColorStop(0.42, mix(p.b, p.bg, 0.35 + L * 0.2)); g.addColorStop(1, mix(p.bg2, p.bg, 0.4 + L * 0.3));
    c.fillStyle = g; c.fill();
  }
  c.fillStyle = mix(p.bg2, p.bg, 0.3); c.fillRect(0, 1650, w, H - 1650);
  for (let i = 0; i < 22; i++) { const y = 1662 + i * 12, l = 90 + rnd(i) * 420, x = rnd(i + 0.4) * w + Math.sin(s.t * 0.9 + i) * 40; c.fillStyle = col(i % 2 ? p.a : '#4FD6FF', 0.24 - i * 0.006); c.fillRect(x - l / 2, y, l, 5); }
};

/** Deep water: jellyfish pulsing upwards, a shoal that turns with the pointer, light coming down from the surface. */
const deepsea: World = (c, w, s, p) => {
  sky(c, w, [[0, p.bg], [0.5, mix(p.bg, p.bg2, 0.6)], [1, p.bg2]]);
  for (let i = 0; i < 6; i++) {
    const x = ((i + 0.5) / 6) * w + Math.sin(s.t * 0.35 + i * 2) * 90 + (s.px / w - 0.5) * 120, wd = 60 + rnd(i) * 110, g = c.createLinearGradient(0, 0, 0, 1250);
    g.addColorStop(0, col(p.a, 0.26)); g.addColorStop(1, col(p.a, 0)); c.fillStyle = g;
    c.beginPath(); c.moveTo(x - wd * 0.4, -10); c.lineTo(x + wd * 0.4, -10); c.lineTo(x + wd * 1.7 + 160, 1250); c.lineTo(x - wd + 60, 1250); c.closePath(); c.fill();
  }
  const jelly = (x: number, y: number, r: number, seed: number) => {
    const q = Math.sin(s.t * 2.1 + seed), open = 1 + q * 0.13 + s.kick * 0.1, rw = r * open, rh = r * (0.92 - q * 0.12);
    glow(c, x, y, r * 2.5, p.a, 0.34);
    c.lineCap = 'round';
    for (let i = 0; i < 9; i++) {
      const u = (i / 8 - 0.5) * 1.7, long = r * (1.9 + rnd(i + seed) * 1.7);
      c.beginPath();
      for (let k = 0; k <= 14; k++) { const v = k / 14; c.lineTo(x + u * rw * (1 - v * 0.35) + Math.sin(v * 6 - s.t * 2.4 + i + seed) * r * 0.24 * v, y + r * 0.1 + v * long); }
      const g = c.createLinearGradient(0, y, 0, y + long); g.addColorStop(0, col(p.a, 0.8)); g.addColorStop(1, col(p.a, 0));
      c.strokeStyle = g; c.lineWidth = i % 3 === 1 ? r * 0.07 : r * 0.026; c.stroke();
    }
    c.beginPath(); c.moveTo(x - rw, y + r * 0.16); c.bezierCurveTo(x - rw * 1.02, y - rh * 1.25, x + rw * 1.02, y - rh * 1.25, x + rw, y + r * 0.16);
    for (let i = 0; i < 6; i++) { const x1 = x + rw - ((i + 1) / 6) * rw * 2; c.quadraticCurveTo(x1 + rw / 6, y + r * 0.32, x1, y + r * 0.16); }
    const g = c.createRadialGradient(x, y - rh * 0.5, r * 0.08, x, y - rh * 0.1, rw * 1.1);
    g.addColorStop(0, col(p.hi, 0.92)); g.addColorStop(0.35, col(p.a, 0.66)); g.addColorStop(1, col(p.b, 0.55));
    c.fillStyle = g; c.fill(); c.strokeStyle = col(p.hi, 0.7); c.lineWidth = 3; c.stroke();
    c.strokeStyle = col(p.hi, 0.35); for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x, y - rh * 0.75); c.quadraticCurveTo(x + i * rw * 0.36, y - rh * 0.5, x + i * rw * 0.36, y + r * 0.08); c.stroke(); }
  };
  const rise = (seed: number, v: number) => mod(seed * 2700 - s.t * v, 2700) - 400;
  const many = Math.max(4, Math.round(w / 330));
  for (let i = 0; i < many; i++) {
    const k = (i + 0.5) / many, r = 78 + rnd(i + 5) * 86, y = rise(rnd(i + 0.3) + i * 0.27, 40 + rnd(i) * 26);
    jelly((i % 2 ? k + 0.08 : k - 0.08) * w + Math.sin(s.t * 0.5 + i * 2) * 50, y, r, i * 1.7);
  }
  const hx = w / 2 + Math.sin(s.t * 0.42) * w * 0.42 * 0.6 + (s.px - w / 2) * 0.4, hy = 1240 + Math.cos(s.t * 0.6) * 140 + (s.py - 960) * 0.22, face = Math.cos(s.t * 0.42) >= 0 ? 1 : -1, tn = Math.abs(Math.cos(s.t * 0.42)) ** 0.4;
  c.fillStyle = col(p.hi, 0.8);
  for (let i = 0; i < 64; i++) {
    const a = rnd(i) * TAU, r = Math.sqrt(rnd(i + 0.5)) * (1 + s.kick * 1.4), x = hx + Math.cos(a) * r * 330 + Math.sin(s.t * 1.6 + i) * 18, y = hy + Math.sin(a) * r * 130 + Math.sin(s.t * 2 + i * 1.3) * 12, z = 13 + rnd(i + 0.8) * 13, wag = Math.sin(s.t * 11 + i) * 0.3;
    c.beginPath(); c.moveTo(x + face * z * 1.5 * tn, y); c.quadraticCurveTo(x, y - z * 0.72, x - face * z * tn, y); c.lineTo(x - face * z * 1.8 * tn, y - z * (0.55 + wag)); c.lineTo(x - face * z * 1.8 * tn, y + z * (0.55 - wag)); c.lineTo(x - face * z * tn, y); c.quadraticCurveTo(x, y + z * 0.72, x + face * z * 1.5 * tn, y); c.fill();
  }
  for (let i = 0; i < 46; i++) { const r = 3 + rnd(i) * 11; c.strokeStyle = col(p.hi, 0.5); c.lineWidth = 2; c.beginPath(); disc(c, rnd(i + 0.3) * w + Math.sin(s.t * 1.4 + i) * 16, mod(rnd(i + 0.6) * 2000 - s.t * (60 + r * 9), 2000) - 40, r); c.stroke(); }
};

/** A Swiss poster that recomposes itself on every cut: disc, bars, quarter, block, in blue, black and yellow, always in the margins. */
const studio: World = (c, w, s, p) => {
  c.fillStyle = p.bg; c.fillRect(0, 0, w, H);
  const k = ease(s.hit / 0.75), a = mod(s.n - 1, 4), b = mod(s.n, 4), at = (v: number[]) => v[a] + (v[b] - v[a]) * k, far = (s.px / w - 0.5) * 30, bob = Math.sin(s.t * 1.1) * 16;
  const yellow = '#FFD43B', ink = '#0B0B0F';
  c.fillStyle = p.a; c.beginPath(); disc(c, at([w - 70, 90, w - 240, 210]) + far, at([1915, 1880, 1900, 1865]) + bob, at([300, 250, 270, 240])); c.fill();
  c.save(); c.translate(at([90, w - 90, 60, w - 60]) - far, at([1830, 1820, 1835, 1825])); c.rotate(at([0, 1.57, 3.14, 4.71]) + s.t * 0.12); c.fillStyle = ink;
  c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 210, 0, Math.PI / 2); c.closePath(); c.fill(); c.fillStyle = yellow; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 120, Math.PI, Math.PI * 1.5); c.closePath(); c.fill(); c.restore();
  c.save(); c.translate(at([w - 130, 120, w - 110, 140]) + far * 0.6, at([90, 80, 60, 100])); c.rotate(at([0, 0.785, 1.57, 2.356])); c.fillStyle = yellow; c.fillRect(-105, -105, 210, 210); c.restore();
  const sx = at([60, w - 300, 60, w - 310]) - far * 0.6;
  c.fillStyle = ink; for (let i = 0; i < 6; i++) { const l = 240 * (0.35 + 0.65 * Math.abs(Math.sin(s.t * 0.9 + i * 0.6))); c.fillRect(sx, 28 + i * 24, l, 11); }
  c.fillStyle = col(ink, 0.8); for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) { const x = w / 2 - 105 + i * 35, y = 1762 + j * 32; c.beginPath(); disc(c, x, y, 4 + 5 * Math.abs(Math.sin(s.t * 1.6 + i * 0.5 + j * 0.8))); c.fill(); }
  c.strokeStyle = p.a; c.lineWidth = 20; c.beginPath(); c.arc(at([-45, w + 45, -45, w + 45]), at([1290, 1190, 1240, 1290]), 110 + bob * 0.6, 0, TAU); c.stroke();
};

export const WORLDS: Record<string, World> = { obsidian, ocean, indigo, cobalt, glass, paper, ice, blueprint, neon, midnight, steel, electric, frost, deepsea, studio };

/** Paints one instant of the world of a look on a canvas of `width` x `height` pixels. */
export const drawWorld = (c: CanvasRenderingContext2D, look: string, width: number, height: number, state: WorldState) => {
  const name = WORLDS[look] ? look : 'obsidian', u = height / H, w = width / u, [a, b, bg, bg2] = PALETTE[name], own = name === 'paper' || name === 'studio', pale = !!state.light && !own;
  const p: Pal = pale ? { a: mix(b, '#0A2A8A', 0.25), b: mix(a, '#5B93F0', 0.55), bg: '#EAF1F8', bg2: '#C9DDF7', hi: '#0B2E86', light: true } : { a, b, bg, bg2, hi: own ? '#0B0B0F' : '#FFFFFF', light: own };
  const t = state.t, hit = state.hit ?? 99, hx = state.hx ?? w / 2, hy = state.hy ?? 900, kick = hit < 4 ? Math.exp(-hit * 3.2) : 0, front = hit * 1500;
  const s: S = {
    t, hit, n: state.n ?? 0, hx, hy, kick, px: state.px ?? w / 2 + Math.sin(t * 0.62) * w * 0.4, py: state.py ?? 1060 + Math.cos(t * 0.47) * 520,
    ring: (x, y) => { if (hit > 1.6) return 0; const d = (Math.hypot(x - hx, y - hy) - front) / 150; return d > 2.6 || d < -2.6 ? 0 : Math.exp(-d * d) * (1 - hit / 1.6); }, // the shock wave of the blow
  };
  c.save(); c.setTransform(u, 0, 0, u, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.lineCap = 'butt'; c.setLineDash([]);
  WORLDS[name](c, w, s, p);
  if (name !== 'studio' && name !== 'paper') { // the quiet zone of the headline and a vignette
    const v = pale ? '#EAF1F8' : mix(bg, bg2, 0.3), q = (name === 'cobalt' ? 0.4 : 0.66) * (state.quiet ?? 1), mid = 0.8 * sat(state.calm ?? 0), cap = Math.max(state.captions ? 0.66 : 0, mid * 0.6);
    const g = c.createLinearGradient(0, 0, 0, H);
    ([[150, 0], [340, q], [730, Math.max(q, mid)], [960, mid], [1390, mid], [1440, cap], [1550, cap], [1690, 0]] as [number, number][]).forEach(([y, k]) => g.addColorStop(y / H, col(v, k)));
    c.fillStyle = g; c.fillRect(0, 0, w, H);
    const e = c.createRadialGradient(w / 2, 960, H * 0.42, w / 2, 960, Math.max(w, H) * 0.68);
    e.addColorStop(0, 'rgba(0,0,0,0)'); e.addColorStop(1, pale ? 'rgba(40,70,110,0.2)' : 'rgba(0,2,10,0.6)');
    c.fillStyle = e; c.fillRect(0, 0, w, H);
  }
  c.restore();
};
