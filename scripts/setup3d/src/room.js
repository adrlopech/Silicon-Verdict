// The room: desk, wall, tower, keyboard and lights.
import * as T from 'three';
import { C, M, FONT, box, cyl, put, tube, group, bake, live, label, plane, halo, glow, rand, paint } from './kit.js';
import { caseFan } from './parts.js';

export async function tower(rest) {
  const g = group(), W = 4.7, H = 4.9, D = 2.3, s = group(g); // stands on y = 0, its glass side looks at +z
  put(s, box(W, .16, D, .05), M.black, 0, .22, 0); put(s, box(W, .16, D, .05), M.black, 0, H - .08, 0); put(s, box(W, H - .2, .08, .02), M.matte, 0, H / 2 + .1, -D / 2 + .04); put(s, box(.1, H - .2, D, .03), M.black, -W / 2 + .05, H / 2 + .1, 0);
  [[-1, 1], [1, 1], [1, -1]].forEach(([x, z]) => put(s, box(.1, H - .2, .1, .02), M.black, x * (W / 2 - .05), H / 2 + .1, z * (D / 2 - .05))); [[-1.9, .8], [1.9, .8], [-1.9, -.8], [1.9, -.8]].forEach(([x, z]) => put(s, cyl(.17, .15, 24, .13), M.rubber, x, .07, z));
  for (let i = 0; i < 26; i++) put(s, box(.09, .012, D * .7, .004), M.soft, -1.9 + i * .152, H + .002, 0); // the vents on top
  put(s, box(.26, .04, .26, .02), M.steel, 1.9, H + .01, .7); put(s, new T.TorusGeometry(.1, .014, 8, 32), M.cyan, 1.9, H + .035, .7, Math.PI / 2);
  put(s, box(W - .24, .035, .035, .01), M.cyan, 0, H - .19, D / 2 - .14); put(s, box(W - .24, .035, .035, .01), M.blue, 0, .34, D / 2 - .1);
  // the board
  const b = group(s, -.78, 3.14, -.92); put(b, box(2.72, 3.1, .07, .02), M.pcb); plane(b, 2.7, 3.08, new T.MeshStandardMaterial({ roughness: .5, metalness: .35, map: paint(1024, 1168, (c, w, h) => { const r = rand(9); c.fillStyle = '#0A1746'; c.fillRect(0, 0, w, h); c.lineWidth = 3; for (let i = 0; i < 150; i++) { c.strokeStyle = i % 9 ? 'rgba(77,123,255,.45)' : 'rgba(255,214,10,.5)'; let x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 3; k++) { const l = 30 + r() * 130, d = Math.floor(r() * 4) * Math.PI / 4; x += Math.cos(d) * l; y += Math.sin(d) * l; c.lineTo(x, y); } c.stroke(); c.fillStyle = 'rgba(160,190,255,.6)'; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); } c.fillStyle = 'rgba(255,255,255,.85)'; c.font = `54px ${FONT}`; c.fillText('SILICON VERDICT  X870', 60, h - 60); }) }), 0, 0, .037);
  put(b, box(.36, 1.45, .5, .06), M.steel, -1.14, .72, .26); for (let i = 0; i < 9; i++) put(b, box(.38, .03, .52, .005), M.soft, -1.14, .12 + i * .15, .26); put(b, box(1.0, .26, .36, .05), M.steel, -.32, 1.36, .2); for (let i = 0; i < 9; i++) put(b, box(.03, .28, .38, .005), M.soft, -.74 + i * .105, 1.36, .2);
  put(b, box(.7, .7, .1, .02), M.silver, -.28, .62, .07); put(b, box(.62, .42, .12, .04), M.steel, .82, -1.0, .08); [0, 1, 2].forEach((i) => put(b, cyl(.06, .16, 16), M.silver, -.95 + i * .16, -.2, .1, Math.PI / 2)); [.55, .69, .83, .97].forEach((x) => put(b, box(.07, 1.5, .09, .01), M.chip, x, .62, .07)); [-.42, -1.16].forEach((y) => put(b, box(2.0, .09, .1, .01), M.chip, -.2, y, .07));
  await rest();
  // the liquid cooler: a pump with a ring and its two hoses to the top
  const p = group(b, -.28, .62, .3); put(p, cyl(.44, .4, 56), M.black, 0, 0, 0, Math.PI / 2); put(p, new T.TorusGeometry(.4, .028, 10, 64), M.cyan, 0, 0, .2); plane(p, .62, .62, label(256, 256, (c) => { c.fillStyle = '#05070C'; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = `112px ${FONT}`; c.textAlign = 'center'; c.fillText('94°', 138, 164); c.fillStyle = '#FF2D3D'; c.fillRect(66, 184, 124, 10); }), 0, 0, .203); halo(p, C.cyan, 1.5, 0, 0, .15, .35);
  [[.3, .12], [.3, -.12]].forEach(([x, y], i) => tube(b, [[-.28 + x, .62 + y, .42], [.2 + i * .1, .66 + y, .6], [.3 + i * .14, 1.15, .56], [.16 + i * .17, 1.62, .4]], .068, M.rubber)); put(s, box(3.6, .2, 1.1, .03), M.matte, -.35, H - .3, -.2);
  // the two clean fans, the power-supply cover and the loose cables
  const fans = [3.96, 1.98].map((y) => { const f = caseFan(1.1); f.o.position.set(1.62, y, -.72); g.add(live(f.o)); return f; });
  put(s, box(W - .2, .06, D - .3, .01), M.black, 0, 1.36, 0); put(s, box(.08, .95, D - .3, .01), M.black, .12, .84, 0); put(s, box(1.9, .06, 1.4, .01), M.steel, 1.2, .37, 0);
  tube(s, [[.66, 1.35, -.5], [.95, 1.9, -.62], [.86, 2.9, -.66], [.62, 3.2, -.75]], .075, M.rubber); tube(s, [[-1.9, 1.36, -.6], [-2.1, 2.4, -.7], [-2.08, 4.1, -.7], [-1.7, 4.45, -.72]], .05, M.rubber);
  await rest(); bake(s); await rest();
  const glass = new T.MeshStandardMaterial({ color: 0x9fc4ff, roughness: .04, metalness: 0, transparent: true, opacity: .1, envMapIntensity: 2.6, depthWrite: false }), door = live(group(g, -W / 2 + .06, H / 2 + .1, D / 2 + .02)), pane = put(door, box(W - .12, H - .36, .035, .03), glass, W / 2 - .06, 0, 0); pane.castShadow = pane.receiveShadow = false; pane.renderOrder = 5;
  const side = put(g, box(.035, H - .36, D - .24, .01), glass, W / 2 - .02, H / 2 + .1, 0); side.castShadow = side.receiveShadow = false; [[1, 1], [1, -1]].forEach(([, y]) => put(door, cyl(.05, .06, 20), M.silver, W - .34, y * (H / 2 - .34), .02, Math.PI / 2));
  return { o: g, door, fans, W, H, D };
}

function keyboard() {
  const g = group(); put(g, box(3.5, .14, 1.24, .06), M.black, 0, .09, 0, .05); const cap = box(.19, .13, .19, .035, 2), n = 14 * 5, keys = new T.InstancedMesh(cap, new T.MeshStandardMaterial({ roughness: .55 }), n + 1), m = new T.Object3D(), c = new T.Color(); let k = 0;
  for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { if (r === 4 && i > 3 && i < 10) { if (i === 4) { m.position.set(-1.56 + 6.5 * .24, .21, .47); m.scale.set(7, 1, 1); m.updateMatrix(); keys.setMatrixAt(k, m.matrix); keys.setColorAt(k++, c.set(0x1b2436)); m.scale.set(1, 1, 1); } continue; } m.position.set(-1.56 + i * .24, .235 - r * .008, -.47 + r * .235); m.updateMatrix(); keys.setMatrixAt(k, m.matrix); const hot = (r === 0 && i === 0) || (r === 1 && i === 2) || (r === 2 && i > 0 && i < 4); keys.setColorAt(k++, c.set(hot ? 0xffd60a : (i + r) % 13 === 12 ? 0x0a3fd1 : 0x1b2436)); }
  keys.count = k; keys.castShadow = keys.receiveShadow = true; const under = put(g, box(3.36, .03, 1.12, .01), glow(C.blue, 1.6), 0, .155, 0, .05); under.castShadow = false; g.add(keys); return g;
}
function mug() { const g = group(), pts = [[0, 0], [.3, 0], [.34, .04], [.35, .72], [.32, .72], [.31, .1], [0, .08]].map((p) => new T.Vector2(...p)); put(g, new T.LatheGeometry(pts, 56), M.white); put(g, new T.TorusGeometry(.2, .045, 14, 40), M.white, .4, .38, 0); put(g, cyl(.31, .02, 40), new T.MeshStandardMaterial({ color: 0x2b1409, roughness: .15 }), 0, .62, 0); const l = new T.CylinderGeometry(.355, .347, .46, 40, 1, true, -.75, 1.5); put(g, l, label(300, 160, (c) => { c.fillStyle = '#0A3FD1'; c.font = `140px ${FONT}`; c.textAlign = 'center'; c.fillText('SV', 150, 136); }), 0, .36, 0); return bake(g); }
function plant() { const g = group(), r = rand(5), leaf = new T.SphereGeometry(1, 14, 8), green = new T.MeshStandardMaterial({ color: 0x2f7d4a, roughness: .55, side: T.DoubleSide }); put(g, cyl(.34, .55, 40, .26), M.white, 0, .27, 0); put(g, cyl(.31, .03, 30), M.soft, 0, .53, 0); for (let i = 0; i < 26; i++) { const a = i * 2.4, t = .35 + r() * .75, b = group(g, 0, .5, 0); b.rotation.set(0, a, 0); const l = put(b, leaf, green, 0, .42 + (1 - t) * .55, .26 * t + .08, .5 + t * .75, 0, 0); l.scale.set(.09 + r() * .05, .34 + r() * .16, .012); } return bake(g); }

/* The SV monogram of docs/logo.svg with real depth: its own outline, cut by the same two slits, hanging from two wires in front of the wall. */
const SV = [[544, 252, 314, 252, 268, 271, 188, 341, 164, 384, 154, 454, 166, 498, 226, 568, 237, 575, 481, 544, 460, 521, 436, 505, 316, 469, 281, 429, 284, 410, 322, 376, 527, 376], [252, 584, 344, 612, 520, 590, 490, 554], [370, 620, 405, 660, 402, 679, 364, 712, 140, 712, 122, 836, 372, 836, 419, 818, 499, 748, 523, 704, 533, 634, 523, 600],
  [584, 332, 616, 527, 743, 511, 707, 296], [790, 505, 931, 488, 1068, 216, 957, 173], [618, 538, 624, 576, 751, 560, 744, 522], [763, 559, 904, 541, 925, 500, 784, 517], [626, 587, 659, 792, 776, 796, 898, 553, 757, 571, 754, 578, 752, 571]];
function logo(parent) {
  const g = group(parent), k = 2.3 / 946, X = (x) => (x - 595) * k, Y = (y) => (504 - y) * k, body = group(g);
  const face = paint(512, 512, (c) => { c.scale(512 / 1190, 512 / 1010); let s = c.createLinearGradient(122, 173, 1068, 836); s.addColorStop(0, '#00F0FF'); s.addColorStop(1, '#007AFF'); c.fillStyle = s; c.fillRect(0, 0, 1190, 1010); s = c.createLinearGradient(0, 796, 0, 173); s.addColorStop(0, 'rgba(200,255,255,0)'); s.addColorStop(1, 'rgba(200,255,255,.85)'); c.fillStyle = s; c.beginPath(); [[776, 796], [1080, 190], [957, 160], [666, 753]].forEach((p) => c.lineTo(...p)); c.fill(); });
  const front = new T.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: face, emissiveIntensity: 1.25, roughness: .85 }), edge = new T.MeshStandardMaterial({ color: 0x0c3aa8, emissive: 0x062a9a, emissiveIntensity: .4, roughness: .24, metalness: .7 });
  SV.forEach((p) => {
    const s = new T.Shape(); for (let i = 0; i < p.length; i += 2) s[i ? 'lineTo' : 'moveTo'](X(p[i]), Y(p[i + 1]));
    const geo = new T.ExtrudeGeometry(s, { depth: .3, bevelThickness: .03, bevelSize: .022, bevelOffset: -.022, bevelSegments: 2 }), at = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < at.count; i++) uv.setXY(i, (at.getX(i) / k + 595) / 1190, 1 - (504 - at.getY(i) / k) / 1010);
    geo.translate(0, 0, -.15); const m = new T.Mesh(geo, [front, edge]); body.add(m);
  });
  [[380, 252], [1012, 194]].forEach(([x, y]) => put(body, cyl(.009, 6, 6), M.silver, X(x), Y(y) + 3, 0).castShadow = false); // the wires
  const h = halo(g, 0x1fa8ff, 1, 0, 0, -.6, .55); h.scale.set(5.6, 4.2, 1);
  return live(Object.assign(g, { tick: (t) => { body.rotation.y = -.06 + Math.sin(t * .55) * .3; } }));
}

export async function room(scene, narrow, rest) {
  const wood = paint(1024, 512, (c, w, h) => { const r = rand(31); c.fillStyle = '#5A3A26'; c.fillRect(0, 0, w, h); for (let i = 0; i < 420; i++) { const y = r() * h, a = 2 + r() * 7; c.strokeStyle = r() > .5 ? `rgba(32,16,8,${.05 + r() * .2})` : `rgba(190,128,84,${.03 + r() * .13})`; c.lineWidth = .6 + r() * 2.4; c.beginPath(); for (let x = -20; x <= w + 20; x += 26) c.lineTo(x, y + Math.sin(x * .006 + i) * a + Math.sin(x * .021 + i * 3) * a * .3); c.stroke(); } [170, 340].forEach((y) => { c.fillStyle = 'rgba(20,9,4,.7)'; c.fillRect(0, y, w, 2.5); }); }, { repeat: [2.4, 1] });
  const still = group(scene); put(still, box(26, .34, 6.3, .07), new T.MeshStandardMaterial({ map: wood, roughness: .42, metalness: .05 }), 0, -.17, .75).castShadow = false; const strip = put(still, box(26, .05, .05, .02), M.yellow, 0, -.38, 3.7); strip.castShadow = false;
  plane(still, 60, 30, new T.MeshStandardMaterial({ color: 0x070b1c, roughness: .9 }), 0, -15.4, 3.2); // the dark under the desk
  plane(scene, 60, 34, new T.MeshStandardMaterial({ color: 0x14204a, roughness: .85 }), 0, 9, -3.2); const rib = new T.InstancedMesh(box(.2, 20, .16, .03, 2), new T.MeshStandardMaterial({ color: 0x182552, roughness: .6, metalness: .1 }), 120), d = new T.Object3D(); for (let i = 0; i < 120; i++) { d.position.set(-20 + i * .34, 9, -3.1); d.updateMatrix(); rib.setMatrixAt(i, d.matrix); } rib.receiveShadow = true; scene.add(rib);
  put(still, box(24, .06, .06, .02), glow(C.blue, 4), 0, .02, -2.6).castShadow = false; const wash = (col, w, h, x, y, k) => { const s = halo(scene, col, 1, x, y, -2.92, k); s.scale.set(w, h, 1); return s; }; wash(0x1f5bff, 30, 9, -1, .3, .6); wash(0x4dc3ff, 11, 9, narrow ? 1.2 : 3.8, 3.2, .4);
  await rest();
  const sign = logo(scene); sign.position.set(narrow ? -2.35 : -.05, narrow ? 6.2 : 5.78, narrow ? -2.1 : -2.65); sign.scale.setScalar(narrow ? .94 : .76); /* over the antennas and behind them, so neither hides the other */
  const kb = keyboard(), mat = put(scene, box(narrow ? 7.6 : 6.7, .03, 2.3, .015), new T.MeshStandardMaterial({ map: paint(1024, 360, (c, w, h) => { const s = c.createLinearGradient(0, 0, w, h); s.addColorStop(0, '#0A3FD1'); s.addColorStop(1, '#071336'); c.fillStyle = s; c.fillRect(0, 0, w, h); c.save(); c.translate(w * .86, h * 1.0); for (let i = 0; i < 18; i++) { c.rotate(Math.PI / 9); c.fillStyle = 'rgba(120,180,255,.1)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(1200, -100); c.lineTo(1200, 100); c.fill(); } c.restore(); }), roughness: .92 }), narrow ? -.6 : -2.7, .015, 2.15); mat.castShadow = false; scene.add(kb);
  if (narrow) { kb.position.set(1.3, .03, 2.3); kb.scale.setScalar(.95); } else { kb.position.set(-3.3, .03, 2.2); const m = mug(); m.position.set(.95, 0, 1.75); m.rotation.y = -.35; scene.add(m); const pl = plant(); pl.position.set(-7.7, 0, -1.1); pl.scale.setScalar(1.25); scene.add(pl); }
  await rest(); const shelf = group(scene); if (!narrow) { put(shelf, box(3.1, .12, 1.15, .03), new T.MeshStandardMaterial({ map: wood, roughness: .5 }), -.2, 3.5, -2.35); put(shelf, box(3.0, .03, .03, .01), M.blue, -.2, 3.43, -1.85); }
  // head stand
  const st = group(scene, ...(narrow ? [-.25, 4.9, -.3] : [7.1, 0, .9])); put(st, cyl(.46, .07, 48), M.steel, 0, .035, -.1); put(st, cyl(.05, 1.75, 20), M.steel, 0, .9, -.16); put(st, box(.62, .1, .3, .05), M.black, 0, 1.78, -.1); bake(st); if (narrow) st.scale.setScalar(.72);
  if (!narrow) tube(scene, [[-.6, .04, -1.0], [.4, .04, -1.5], [1.2, .04, -1.2], [1.7, .3, -1.2]], .045, M.rubber);
  await rest(); bake(still); return { sign };
}

export function lights(scene, renderer, narrow, small) {
  const env = new T.Scene(), soft = (c, k, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  env.background = new T.Color(0x070c20); soft(0xffffff, 9, 5, 1.6, -4, 6, 5); soft(0x4dc3ff, 7, 1, 7, 8, 1, 2); soft(0x1f5bff, 6, 9, 2, 0, -1, -7); soft(0xffe9b0, 5, 1.2, 5, -8, 1, 3); soft(0xffffff, 3, 7, .5, 1, 2.5, 8);
  const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, .03).texture; scene.environmentIntensity = .75; pm.dispose();
  scene.add(new T.HemisphereLight(0x7f9dff, 0x2a1a12, .55)); const L = (l, x, y, z) => { l.position.set(x, y, z); l.decay = 0; scene.add(l); return l; };
  const key = L(new T.SpotLight(0xfff0dc, 3.3, 0, .62, .7), -6.5, 11, 11); key.target.position.set(.6, 1.2, 0); scene.add(key.target); key.castShadow = true; key.shadow.mapSize.setScalar(small ? 1024 : 2048); key.shadow.camera.near = 6; key.shadow.camera.far = 28; key.shadow.bias = -.0006; key.shadow.normalBias = .02; key.shadow.radius = 5;
  const fill = L(new T.DirectionalLight(0x6f9bff, .8), 9, 5, 8); void fill; const tx = narrow ? 1.25 : 3.85; const P = (c, k, d, x, y, z) => { const p = new T.PointLight(c, k, d, 1.6); p.position.set(x, y, z); scene.add(p); return p; };
  P(0x6fc0ff, 17, 5, tx - .2, 4.2, .7); P(0x3f78ff, 13, 4, tx + .6, 1.8, .9); P(0x3f7bff, 10, 9, narrow ? -2.4 : -3.2, 1.6, .9); P(0x35b4ff, 6, 7, narrow ? -2.3 : 0, 5.4, -1.3);
  return { key };
}
