// Every part a ticket talks about, modelled from simple solids. Each maker returns {o, w, h, tick(t, near)}: the group, centred on its own origin and facing +z, its size and how it misbehaves.
import * as T from 'three';
import { C, M, FONT, box, cyl, put, tube, group, bake, live, label, screen, plane, halo, glow, rand, paint } from './kit.js';

function blades(r0, r1, n, twist = .3) { // swept blades with a real pitch
  const pos = [], idx = [], R = 7, A = 5;
  for (let b = 0; b < n; b++) for (let i = 0; i <= R; i++) for (let j = 0; j <= A; j++) {
    const t = i / R, c = j / A - .5, r = r0 + (r1 - r0) * t, a = b / n * Math.PI * 2 + t * .55 + c * (5.1 / n) * (1 - .12 * t), k = b * (R + 1) * (A + 1) + i * (A + 1) + j;
    pos.push(Math.cos(a) * r, Math.sin(a) * r, -c * twist * (1.15 - .4 * t) * r1);
    if (i < R && j < A) idx.push(k, k + 1, k + A + 1, k + 1, k + A + 2, k + A + 1);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(pos.length / 3 * 2).fill(0), 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function rotor(parent, r, n, mat = M.blade, z = 0) { const o = live(group(parent, 0, 0, z)); put(o, blades(r * .3, r * .96, n), mat); put(o, cyl(r * .33, r * .34), M.black, 0, 0, 0, Math.PI / 2); put(o, cyl(r * .22, r * .36), M.steel, 0, 0, .004, Math.PI / 2); return o; }
export function caseFan(size = 1.1, led = M.cyan, dirty = false) {
  const g = group(), s = new T.Shape(), h = size / 2, q = .1; s.moveTo(-h + q, -h); s.lineTo(h - q, -h); s.quadraticCurveTo(h, -h, h, -h + q); s.lineTo(h, h - q); s.quadraticCurveTo(h, h, h - q, h); s.lineTo(-h + q, h); s.quadraticCurveTo(-h, h, -h, h - q); s.lineTo(-h, -h + q); s.quadraticCurveTo(-h, -h, -h + q, -h);
  const hole = new T.Path(); hole.absarc(0, 0, h * .9, 0, Math.PI * 2, true); s.holes.push(hole);
  put(g, new T.ExtrudeGeometry(s, { depth: .24, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 2, curveSegments: 40 }), M.black, 0, 0, -.12);
  put(g, new T.TorusGeometry(h * .92, .022, 10, 64), led, 0, 0, .135); [0, 1, 2].forEach((i) => put(g, box(h * 1.7, .05, .03), M.matte, 0, 0, -.12, 0, 0, i * Math.PI / 3));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, y]) => put(g, cyl(.035, .28, 12), M.steel, x * h * .86, y * h * .86, 0, Math.PI / 2));
  const spin = rotor(g, h * .88, 9);
  if (dirty) { // fluff on the leading edges and between the blades
    const rnd = rand(77), n = 230, lint = new T.MeshStandardMaterial({ color: 0x8d8a86, roughness: 1, transparent: true, depthWrite: false, side: T.DoubleSide, alphaMap: paint(128, 128, (c) => { const r = rand(3); c.fillStyle = '#000'; c.fillRect(0, 0, 128, 128); const g = c.createRadialGradient(64, 64, 4, 64, 64, 50); g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); for (let i = 0; i < 70; i++) { c.strokeStyle = `rgba(255,255,255,${.12 + r() * .5})`; c.lineWidth = .7 + r() * 1.4; const x = 64 + (r() - .5) * 70, y = 64 + (r() - .5) * 70; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (r() - .5) * 46, y + (r() - .5) * 46, x + (r() - .5) * 52, y + (r() - .5) * 52); c.stroke(); } }) });
    const dust = new T.InstancedMesh(new T.PlaneGeometry(1, 1), lint, n), m = new T.Object3D(); dust.renderOrder = 2;
    for (let i = 0; i < n; i++) { const b = i % 9, t = .34 + rnd() * .62, a = b / 9 * Math.PI * 2 + (t - .3) / .66 * .55 + .2 + (rnd() - .5) * .3; m.position.set(Math.cos(a) * h * .88 * t, Math.sin(a) * h * .88 * t, .07 + rnd() * .06); m.scale.setScalar(.06 + rnd() * rnd() * .2); m.rotation.set((rnd() - .5) * .7, (rnd() - .5) * .7, rnd() * 6); m.updateMatrix(); dust.setMatrixAt(i, m.matrix); }
    spin.add(dust);
  }
  return { o: bake(g), spin };
}

export function gpu() {
  const g = group(), W = 3.05, H = 1.24;
  put(g, box(W, H, .3, .07), M.black, 0, 0, 0); put(g, box(W - .1, H - .02, .05, .02), M.steel, 0, .02, -.19); put(g, box(W * .96, .05, .2), M.pcb, .02, -H / 2 - .01, -.1);
  [[-1.0], [0], [1.0]].forEach(([x], i) => { put(g, new T.TorusGeometry(.465, .045, 12, 56), M.steel, x, 0, .15); put(g, cyl(.45, .05, 48), M.soft, x, 0, .13, Math.PI / 2); if (i === 1) put(g, new T.TorusGeometry(.435, .014, 8, 56), M.cyan, x, 0, .19); });
  [[-.5, .43, .5], [.5, .43, -.5], [-.5, -.43, -.5], [.5, -.43, .5]].forEach(([x, y, r]) => put(g, box(.34, .1, .06, .02), M.steel, x, y, .15, 0, 0, r)); // the angular shroud
  [-1.47, 1.47].forEach((x) => put(g, box(.05, H * .72, .05), M.steel, x, 0, .15));
  put(g, box(W * .8, .06, .18, .02), M.cyan, .1, H / 2 + .015, .02); put(g, box(.05, H + .2, .42, .01), M.silver, -W / 2 - .03, -.02, -.02); [0, 1, 2].forEach((i) => put(g, box(.03, .22, .09, .01), M.chip, -W / 2 - .05, .3 - i * .3, 0));
  for (let i = 0; i < 26; i++) put(g, box(.045, .12, .03, .005), M.gold, -.95 + i * .06, -H / 2 - .08, -.1);
  put(g, box(.42, .13, .16), M.chip, .95, H / 2 + .05, -.1);
  plane(g, .66, .11, label(512, 86, (c) => { c.fillStyle = '#fff'; c.font = `64px ${FONT}`; c.fillText('SILICON', 6, 68); c.fillStyle = '#FFD60A'; c.fillText('RTX', 232, 68); }), 0, -.55, .157);
  bake(g); const fans = [-1, 0, 1].map((x, i) => { const f = rotor(g, .42, 11, M.blade, .17); f.position.x = x; f.userData.dir = i === 1 ? -1 : 1; return f; });
  return { o: g, w: 3.2, h: 1.5, tick: (t, near) => fans.forEach((f) => { f.rotation.z = f.userData.dir * t * (near ? 1.4 : 5); }) };
}
export function ram() {
  const g = group(), bars = [];
  [-.21, .21].forEach((z, k) => {
    const s = group(g, k ? .1 : -.1, k ? -.05 : .05, z); put(s, box(2.1, .52, .035, .01), M.pcb, 0, -.02, 0); [1, -1].forEach((f) => { put(s, box(2.12, .46, .035, .02), M.black, 0, .04, f * .045); put(s, box(.7, .3, .02, .01), M.steel, -.56, .04, f * .066, 0, 0, .0); put(s, box(.7, .3, .02, .01), M.steel, .56, .04, f * .066); });
    for (let i = 0; i < 44; i++) if (i !== 25) put(s, box(.03, .1, .045, .004), M.gold, -.99 + i * .046, -.3, 0);
    plane(s, .5, .2, label(256, 100, (c) => { c.fillStyle = '#fff'; c.font = `70px ${FONT}`; c.textAlign = 'center'; c.fillText('DDR5', 128, 78); }), 0, .04, .068);
    for (let i = 0; i < 8; i++) { const m = put(s, box(.25, .1, .1, .03), glow(C.cyan, 1.5), -.91 + i * .26, .31, 0); live(m); m.castShadow = false; bars.push([m, i + k * 2]); }
  });
  const col = [new T.Color(C.cyan), new T.Color(C.blue), new T.Color(C.yellow)];
  return { o: bake(g), w: 2.3, h: .9, tick: (t, near) => bars.forEach(([m, i]) => { const v = .5 + .5 * Math.sin(t * (near ? 1.1 : 2.2) - i * .7); m.material.emissive.lerpColors(col[1], col[0], v); m.material.emissiveIntensity = .5 + v * 1.2; }) };
}
export function ssd() {
  const g = group(); put(g, box(1.6, .44, .04, .01), M.pcb); [[-.42, .36, .34], [.02, .3, .34], [.4, .3, .34]].forEach(([x, w, h], i) => put(g, box(w, h, .05, .015), i ? M.chip : M.steel, x, 0, .04));
  for (let i = 0; i < 12; i++) if (i !== 8) put(g, box(.07, .024, .046, .004), M.gold, .79, -.18 + i * .032, 0); put(g, new T.TorusGeometry(.05, .016, 8, 24, Math.PI), M.gold, -.79, 0, .022, 0, 0, -Math.PI / 2);
  [[.62, .12], [.66, -.1], [.6, 0], [-.7, .15], [-.7, -.15]].forEach(([x, y]) => put(g, box(.05, .03, .03, .004), M.silver, x, y, .03));
  plane(g, .98, .3, label(512, 156, (c, w, h) => { c.fillStyle = '#0A3FD1'; c.fillRect(0, 0, w, h); c.fillStyle = '#FFD60A'; c.fillRect(0, 0, 18, h); c.fillStyle = '#fff'; c.font = `78px ${FONT}`; c.fillText('NVMe 2TB', 40, 98); c.font = '600 24px sans-serif'; c.fillText('PCIe 4.0 x4   M.2 2280', 42, 136); }), .08, 0, .068);
  const led = live(put(g, box(.05, .05, .03, .01), glow(C.yellow, 3), .7, .15, .035));
  return { o: bake(g), w: 1.7, h: .5, tick: (t) => { led.material.emissiveIntensity = Math.sin(t * 3) > .2 ? 4 : .2; } };
}
export function dustyFan() { const f = caseFan(1.1, glow(C.red, 1.25), true), h = halo(f.o, C.red, 2.6, 0, 0, .1, .0); return { o: f.o, w: 1.15, h: 1.15, tick: (t, near) => { f.spin.rotation.z = -(t * 1.1 + Math.sin(t * 9) * .05); h.material.opacity = (near ? .34 : .16) * (.7 + .3 * Math.sin(t * 2.6)); } }; }
export function hdd() {
  const g = group(), W = 1.36, H = 1.0; put(g, box(W, H, .3, .05), M.silver, 0, 0, -.06); put(g, box(W - .1, H - .1, .1, .06), M.black, 0, 0, .06);
  const disk = live(group(g, -.13, .02, .125)); put(disk, cyl(.42, .02, 72), M.mirror, 0, 0, 0, Math.PI / 2); put(disk, cyl(.13, .05, 40), M.silver, 0, 0, .015, Math.PI / 2); for (let i = 0; i < 6; i++) put(disk, cyl(.016, .06, 10), M.steel, Math.cos(i * 1.047) * .085, Math.sin(i * 1.047) * .085, .018, Math.PI / 2);
  const arm = live(group(g, .47, -.33, .16)); put(arm, cyl(.09, .07, 28), M.steel, 0, 0, 0, Math.PI / 2); const sh = new T.Shape(); sh.moveTo(-.07, .02); sh.lineTo(-.02, .58); sh.lineTo(.02, .58); sh.lineTo(.07, .02); put(arm, new T.ExtrudeGeometry(sh, { depth: .02, bevelEnabled: false }), M.silver, 0, 0, 0); put(arm, box(.06, .06, .02, .005), M.chip, 0, .58, .01);
  [[-1, -1], [1, -1], [-1, 1], [1, 1], [1, .1]].forEach(([x, y]) => put(g, cyl(.035, .03, 6), M.steel, x * (W / 2 - .07), y * (H / 2 - .07), .1, Math.PI / 2));
  plane(g, .34, .14, label(200, 84, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#05070C'; c.font = `58px ${FONT}`; c.textAlign = 'center'; c.fillText('1 TB', w / 2, 64); }), .42, .36, .113);
  return { o: bake(g), w: 1.45, h: 1.1, tick: (t) => { disk.rotation.z = -t * 6; arm.rotation.z = .5 + .16 * Math.sin(t * 1.7) + .05 * Math.sin(t * 7); } };
}
export function psu() {
  const g = group(), W = 1.62, H = .96; put(g, box(W, H, 1.2, .05), M.matte, 0, 0, -.6); put(g, box(W - .06, H - .06, .04, .04), M.black, 0, 0, .005);
  plane(g, .86, .66, label(420, 322, (c, w, h) => { c.fillStyle = '#FFD60A'; c.fillRect(0, 0, w, h); c.fillStyle = '#05070C'; c.font = `168px ${FONT}`; c.fillText('750', 24, 178); c.font = `84px ${FONT}`; c.fillText('W', 300, 178); c.fillRect(24, 204, w - 48, 6); c.font = `62px ${FONT}`; c.fillText('80 PLUS GOLD', 24, 284); }), -.27, 0, .03);
  put(g, box(.34, .5, .05, .03), M.soft, .47, .12, .02); const rock = live(group(g, .47, .12, .05)); put(rock, box(.25, .38, .09, .04), M.black); plane(rock, .14, .24, label(100, 170, (c) => { c.strokeStyle = '#fff'; c.lineWidth = 11; c.beginPath(); c.arc(50, 120, 26, 0, 7); c.stroke(); c.beginPath(); c.moveTo(50, 14); c.lineTo(50, 66); c.stroke(); }), 0, 0, .047); rock.rotation.x = .2;
  const led = live(put(g, cyl(.05, .03, 24), glow(C.red, 3), .47, -.3, .03, Math.PI / 2)), h = halo(g, C.red, .9, .47, -.3, .1, .5);
  return { o: bake(g), w: 1.7, h: 1, tick: (t) => { const v = (t % 3.4) < .12 || (t % 3.4 > .3 && t % 3.4 < .42) ? 1 : .06; led.material.emissiveIntensity = .3 + v * 1.6; h.material.opacity = v * .7; } };
}

function game(c, w, h, stutter) {
  const s = c.createLinearGradient(0, 0, 0, h); s.addColorStop(0, '#0B1E6B'); s.addColorStop(.55, '#2C74FF'); s.addColorStop(.8, '#8FD0FF'); c.fillStyle = s; c.fillRect(0, 0, w, h);
  const m = c.createRadialGradient(w * .7, h * .32, 10, w * .7, h * .32, h * .5); m.addColorStop(0, '#fff'); m.addColorStop(.16, '#FFF3B0'); m.addColorStop(.2, 'rgba(255,220,120,.4)'); m.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = m; c.fillRect(0, 0, w, h);
  const ridge = (y, a, f, col, sd) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 8) c.lineTo(x, h * y - Math.abs(Math.sin(x * f + sd) * a + Math.sin(x * f * 2.7 + sd * 2) * a * .35)); c.lineTo(w, h); c.fill(); };
  ridge(.74, h * .3, .006, '#1C49C4', 1); ridge(.82, h * .24, .009, '#122F8E', 3); ridge(.93, h * .2, .012, '#0A1A55', 5); c.fillStyle = '#050B26'; c.fillRect(0, h * .9, w, h);
  c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(w / 2 - 26, h / 2); c.lineTo(w / 2 - 8, h / 2); c.moveTo(w / 2 + 8, h / 2); c.lineTo(w / 2 + 26, h / 2); c.moveTo(w / 2, h / 2 - 26); c.lineTo(w / 2, h / 2 - 8); c.moveTo(w / 2, h / 2 + 8); c.lineTo(w / 2, h / 2 + 26); c.stroke();
  c.fillStyle = 'rgba(5,7,12,.72)'; c.fillRect(28, 28, 330, 170); c.fillStyle = '#FFD60A'; c.font = `76px ${FONT}`; c.fillText(stutter ? '143 FPS' : '144 HZ', 48, 106);
  c.strokeStyle = '#FF2D3D'; c.lineWidth = 5; c.beginPath(); for (let i = 0; i < 30; i++) c.lineTo(48 + i * 10, 176 - (stutter && i % 7 === 3 ? 56 : 6 + (i * 7 % 5))); c.stroke(); c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(w - 330, h - 60, 300, 20); c.fillStyle = '#FF2D3D'; c.fillRect(w - 330, h - 60, 190, 20);
}
function settings(c, w, h) {
  c.fillStyle = '#EAF1FF'; c.fillRect(0, 0, w, h); c.fillStyle = '#0A3FD1'; c.fillRect(0, 0, w, 74); c.fillStyle = '#fff'; c.font = '700 34px sans-serif'; c.fillText('Advanced display', 36, 50); c.fillStyle = '#05070C'; c.font = '700 40px sans-serif'; c.fillText('Refresh rate', 60, 170);
  c.fillStyle = '#fff'; c.fillRect(60, 200, w - 120, 120); c.strokeStyle = '#0A3FD1'; c.lineWidth = 6; c.strokeRect(60, 200, w - 120, 120); c.fillStyle = '#FF2D3D'; c.font = `92px ${FONT}`; c.fillText('60 Hz', 90, 296); ['120 Hz', '144 Hz'].forEach((t, i) => { c.fillStyle = i ? '#FFD60A' : '#D6E3FF'; c.fillRect(60, 334 + i * 104, w - 120, 94); c.fillStyle = '#05070C'; c.font = `64px ${FONT}`; c.fillText(t, 90, 404 + i * 104); });
}
export function monitor(W, slow) {
  const g = group(), H = W * .575, head = live(group(g)); put(head, box(W, H, .1, .05), M.black, 0, 0, 0); put(head, box(W * .5, H * .5, .16, .08), M.matte, 0, 0, -.1); put(head, box(W * .97, .03, .02, .008), M.steel, 0, -H / 2 + .05, .052);
  const mat = screen(1024, 576, slow ? settings : (c, w, h) => game(c, w, h, true), slow ? .75 : 1.1), sc = live(plane(head, W - .1, H - .14, mat, 0, .015, .056)); mat.emissiveMap.wrapS = T.RepeatWrapping; put(head, box(.05, .02, .02, .005), M.yellow, W / 2 - .2, -H / 2 + .05, .055);
  put(g, box(.26, 1.3, .12, .05), M.steel, 0, -H / 2 - .1, -.2); put(g, box(W * .36, .05, .95, .03), M.steel, 0, -H / 2 - .62, -.05); bake(head); bake(g);
  return { o: g, w: W, h: H + .8, foot: H / 2 + .645, tick: (t, near) => { if (slow) { mat.emissiveIntensity = .72 + .06 * Math.sin(Math.floor(t * 6) * 2.1); return; } const p = t % 2.6, j = near && p > 1.2 && p < 1.75 ? Math.floor((p - 1.2) * 11) : 0; mat.emissiveMap.offset.x = [0, .03, -.02, .045, .01, -.03, 0][j] || 0; } };
}
export function router() {
  const g = group(); put(g, box(2.1, .3, 1.0, .1), M.black, 0, -.2, 0); put(g, box(1.7, .05, .7, .02), M.steel, 0, -.05, 0); for (let i = 0; i < 9; i++) put(g, box(.9, .02, .03, .005), M.soft, 0, -.02, -.28 + i * .07);
  const legs = [-.9, -.42, .42, .9]; legs.forEach((x, i) => { const a = group(g, x, -.12, -.42); a.rotation.z = -x * .16; put(a, cyl(.05, .16, 16), M.steel, 0, .05, 0); put(a, box(.1, 1.05, .06, .03), M.black, 0, .62, 0); });
  const leds = []; for (let i = 0; i < 6; i++) leds.push(live(put(g, box(.1, .04, .03, .01), glow(i === 5 ? C.yellow : C.cyan, 2), -.5 + i * .2, -.2, .5)));
  const waves = [.45, .75, 1.05].map((r) => { const m = put(g, new T.TorusGeometry(r, .028, 8, 40, 1.5), new T.MeshBasicMaterial({ color: C.cyan, transparent: true, blending: T.AdditiveBlending, depthWrite: false }), 0, .35, 0, 0, 0, Math.PI / 2 - .75); m.castShadow = m.receiveShadow = false; return live(m); }); bake(g);
  return { o: g, w: 2.4, h: 1.9, tick: (t) => { const c = t % 2.4; waves.forEach((m, i) => { m.material.opacity = Math.max(0, Math.min(1, 1.3 - Math.abs(c - .4 - i * .38) * 2)) * (t % 7 > 5.6 ? .12 : 1); }); leds.forEach((l, i) => { l.material.emissiveIntensity = Math.sin(t * (5 + i * 1.7)) > -.3 ? 2.4 : .15; }); } };
}
export function mouse() { // lies on the desk: its top looks up (+y)
  const g = group(), geo = new T.SphereGeometry(1, 56, 32), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const w = .33 * (1 - .13 * Math.exp(-((z - .05) ** 2) * 7)); y = y < 0 ? y * .12 : Math.pow(y, .82) * (.33 + .07 * z); p.setXYZ(i, Math.sign(x) * Math.pow(Math.abs(x), .86) * w, y, z * .6); } geo.computeVertexNormals();
  put(g, geo, M.black, 0, .06, 0); put(g, box(.012, .02, .5, .004), M.soft, 0, .335, -.33, -.32); const wheel = live(put(g, cyl(.085, .07, 28), M.rubber, 0, .33, -.34, 0, 0, Math.PI / 2)); put(g, box(.035, .03, .16, .01), M.cyan, 0, .4, -.1, .02);
  put(g, new T.TorusGeometry(.3, .014, 8, 40, Math.PI), M.cyan, 0, .16, .3, -1.05, 0, Math.PI); [0, 1].forEach((i) => put(g, box(.04, .05, .16, .015), M.steel, -.305, .2, -.08 + i * .2)); tube(g, [[0, .1, -.6], [.05, .06, -.95], [.35, .04, -1.3], [.3, .04, -1.9]], .022, M.rubber);
  return { o: bake(g), w: .85, h: 1.3, flat: true, tick: (t, near) => { wheel.rotation.x = t; } };
}
export function phone() {
  const g = group(), face = group(g); put(face, box(.82, 1.68, .09, .1, 5), M.steel); put(face, box(.79, 1.65, .095, .09, 5), M.chip);
  const mk = (red) => (c, w, h) => { const s = c.createLinearGradient(0, 0, 0, h); s.addColorStop(0, red ? '#3A0710' : '#06206F'); s.addColorStop(1, '#05070C'); c.fillStyle = s; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '600 34px sans-serif'; c.textAlign = 'center'; c.fillText('21:47', w / 2, 122); c.strokeStyle = '#fff'; c.lineWidth = 12; c.strokeRect(w / 2 - 80, 190, 160, 270); c.fillStyle = '#fff'; c.fillRect(w / 2 - 34, 164, 68, 22); c.fillStyle = '#FF2D3D'; c.fillRect(w / 2 - 62, 402, 124, 40); c.fillStyle = '#fff'; c.font = `120px ${FONT}`; c.fillText('9%', w / 2, 610); c.fillStyle = '#FFD60A'; c.font = '700 32px sans-serif'; c.fillText('Phone is too hot', w / 2, 680); };
  const mat = screen(384, 800, mk(true), 1.1); live(plane(face, .74, 1.58, mat, 0, 0, .049)); put(face, box(.2, .045, .01, .02), M.chip, 0, .7, .052); put(g, box(.5, .06, .5, .03), M.steel, 0, -.86, -.12); put(g, box(.3, .7, .05, .02), M.steel, 0, -.52, -.22, .2); face.rotation.x = -.16; const h = halo(g, C.red, 2.2, 0, 0, -.1, .1); bake(g);
  return { o: g, w: .95, h: 1.8, tick: (t, near) => { mat.emissiveIntensity = .95 + .2 * Math.sin(t * 3); h.material.opacity = (near ? .3 : .12) * (.7 + .3 * Math.sin(t * 3)); } };
}
export function headset() {
  const g = group(); tube(g, [[-.62, -.15, 0], [-.6, .35, 0], [-.32, .74, 0], [0, .84, 0], [.32, .74, 0], [.6, .35, 0], [.62, -.15, 0]], .055, M.steel, 60); tube(g, [[-.44, .5, 0], [-.24, .68, 0], [0, .74, 0], [.24, .68, 0], [.44, .5, 0]], .1, M.rubber, 40);
  [-1, 1].forEach((s) => { const c = group(g, s * .6, -.32, 0); c.rotation.z = s * -.06; put(c, cyl(.36, .2, 48), M.black, s * .06, 0, 0, 0, 0, Math.PI / 2); put(c, new T.TorusGeometry(.27, .1, 14, 44), M.rubber, -s * .09, 0, 0, 0, Math.PI / 2); put(c, new T.TorusGeometry(.25, .018, 8, 48), M.cyan, s * .165, 0, 0, 0, Math.PI / 2); put(c, cyl(.12, .22, 32), M.steel, s * .07, 0, 0, 0, 0, Math.PI / 2); });
  tube(g, [[-.66, -.5, .1], [-.62, -.72, .3], [-.4, -.82, .55], [-.12, -.8, .66]], .024, M.steel); const mic = live(put(g, new T.CapsuleGeometry(.055, .1, 6, 16), glow(C.red, 1.1), -.06, -.8, .67, 0, 0, Math.PI / 2)); const h = halo(g, C.red, .7, -.06, -.8, .7, .5); bake(g);
  return { o: g, w: 1.75, h: 1.9, tick: (t) => { const v = .5 + .5 * Math.sin(t * 5) * Math.sin(t * 13); mic.material.emissiveIntensity = .5 + v * 1; h.material.opacity = .15 + v * .5; } };
}
