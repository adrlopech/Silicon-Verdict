// The parts of the desk as cut-out pictures for the home page: the same models, one at a time, under studio lights and over nothing. `node stills.mjs` opens this in a headless browser and saves them.
import * as T from 'three';
import * as P from './parts.js';
import { C, M, FONT, box, put, group, bake, plane, label, quality } from './kit.js';
import { tower, lights } from './room.js';

function cpu() {
  const g = group(); put(g, box(1.5, 1.5, .07, .02), M.pcb); put(g, box(1.42, 1.42, .02, .005), M.gold, 0, 0, -.04); put(g, box(1.16, 1.16, .1, .05), M.silver, 0, 0, .07);
  [[0, .62, .5, .1], [0, -.62, .5, .1], [.62, 0, .1, .5], [-.62, 0, .1, .5]].forEach(([x, y, w, h]) => put(g, box(w, h, .13, .03), M.silver, x, y, .055));
  for (let i = 0; i < 9; i++) [-.71, .71].forEach((x) => { put(g, box(.05, .07, .03, .005), M.gold, x, -.6 + i * .15, .04); put(g, box(.07, .05, .03, .005), M.gold, -.6 + i * .15, x, .04); });
  plane(g, .98, .98, label(512, 512, (c) => { c.fillStyle = '#1b2740'; c.textAlign = 'center'; c.font = `150px ${FONT}`; c.fillText('SILICON', 256, 230); c.fillText('VERDICT', 256, 390); c.fillStyle = '#0A3FD1'; c.fillRect(60, 420, 392, 14); c.font = `44px ${FONT}`; c.fillStyle = '#44506b'; c.fillText('8 CORES  ·  5.2 GHz', 256, 86); }, .35), 0, 0, .123);
  return { o: bake(g) };
}
const all = { cpu, gpu: P.gpu, ram: P.ram, ssd: P.ssd, fan: P.dustyFan, hdd: P.hdd, psu: P.psu, router: P.router, mouse: P.mouse, headset: P.headset, phone: P.phone, monitor: () => P.monitor(4), case: null };

window.SVStill = async (id, size, [rx, ry, rz], t = 2) => {
  await document.fonts.load('40px Anton', 'SV09'); quality(5);
  const canvas = document.createElement('canvas'), r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true }); r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.65; r.shadowMap.enabled = true; r.setSize(size, size, false); r.setClearColor(0, 0);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(22, 1, .1, 200); let o;
  if (id === 'case') { const pc = await tower(async () => {}), g = pc.o, at = (p, x, y, z, ro = [0, 0, 0], k = 1) => { const m = p(); m.o.position.set(x, y, z); m.o.rotation.set(...ro); m.o.scale.setScalar(k); g.add(m.o); m.tick && m.tick(t, false); }; at(P.gpu, -.62, 2.12, .05); at(P.ram, -.02, 3.76, -.6, [0, Math.PI / 2, Math.PI / 2], .68); at(P.ssd, -1, 2.98, -.8, [0, 0, 0], .86); at(P.dustyFan, 1.62, 2.97, -.72); at(P.hdd, 1.2, .87, .42); at(P.psu, -1.3, .86, .55, [0, 0, 0], .95); o = g; }
  else { const p = all[id](); p.tick && p.tick(t, id !== 'ram'); o = p.o; }
  lights(scene, r, false, false); scene.environmentIntensity = 1.15;
  scene.traverse((l) => { if (l.isPointLight && id !== 'case') l.intensity = 0; });
  const glows = []; o.traverse((m) => { if (m.isSprite) glows.push(m); }); glows.forEach((m) => m.parent.remove(m)); // a glow needs something behind it
  const holder = new T.Group(); holder.add(o); holder.rotation.set(rx, ry, rz); scene.add(holder); holder.updateMatrixWorld(true);
  const b = new T.Box3().setFromObject(holder), c = b.getCenter(new T.Vector3()), s = b.getBoundingSphere(new T.Sphere()).radius; holder.position.sub(c);
  if (id === 'case') scene.traverse((l) => { if (l.isPointLight) l.position.set(l.position.x - 3.85, l.position.y, l.position.z + .4).sub(c); });
  cam.position.set(0, 0, s / Math.sin(11 * Math.PI / 180) * 1.02);
  [[0xfff2e0, 3.6, -4, 6, 7], [0x4d9bff, 4.2, 7, 1, -3], [0xffffff, 1.2, 3, 0, 8]].forEach(([col, k, x, y, z]) => { const l = new T.DirectionalLight(col, k); l.position.set(x, y, z); scene.add(l); });
  r.render(scene, cam); const url = canvas.toDataURL('image/png'); r.dispose(); r.forceContextLoss(); return url;
};
