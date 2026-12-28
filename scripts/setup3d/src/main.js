/*! The 3D desk of fix.html. Built from scripts/setup3d with three.js (MIT licence, https://threejs.org). window.SVSetup(canvas, ids, options) draws it; docs/bench.js drives it. */
import * as T from 'three';
import { quality } from './kit.js';
import * as P from './parts.js';
import { tower, room, lights } from './room.js';

const V = (x, y, z) => new T.Vector3(x, y, z), ease = (t) => t * t * (3 - 2 * t), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

const rest = () => (window.scheduler && scheduler.yield ? scheduler.yield() : new Promise((ok) => setTimeout(ok))); // hands the page back to the browser between two pieces of work, so a slow phone keeps scrolling while the desk is built

window.SVSetup = async function (canvas, ids, { narrow, still }) {
  if (document.fonts) await document.fonts.load('40px Anton', 'SV09').catch(() => {});
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); renderer.toneMapping = T.NeutralToneMapping; renderer.toneMappingExposure = 1.25; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  const scene = new T.Scene(); scene.background = new T.Color(0x060a1a); scene.fog = new T.Fog(0x060a1a, 26, 60); const cam = new T.PerspectiveCamera(28, 1, .1, 90);
  quality(narrow ? 2 : 3); await rest(); lights(scene, renderer, narrow, narrow); await rest(); const { sign } = await room(scene, narrow, rest); await rest(); const pc = await tower(rest), tx = narrow ? 1.25 : 3.85; pc.o.position.set(tx, 0, -.35); scene.add(pc.o);

  // where every part lives, how it is turned there and where it goes when it is picked. `out` is added to its place; `dir` is where the camera looks from
  const inT = (x, y, z) => V(tx + x, y, z - .35), n = narrow, all = {
    fps: [P.gpu, inT(-.62, 2.12, .05), [0, 0, 0], V(-.2, .3, 3.4), V(-.35, .25, 1), [-.05, .06, 0]], ram: [P.ram, inT(-.02, 3.76, -.6), [0, Math.PI / 2, Math.PI / 2], V(.2, .1, 3.7), V(-.3, .3, 1), [.1, .05, 0], .68], slow: [P.ssd, inT(-1.0, 2.98, -.8), [0, 0, 0], V(.3, .2, 3.6), V(-.25, .4, 1), [-.2, 0, .06], .86],
    hot: [P.dustyFan, inT(1.62, 2.97, -.72), [0, 0, 0], V(-.5, .1, 3.9), V(-.3, .2, 1), [0, 0, 0]], disk: [P.hdd, inT(1.2, .87, .42), [0, 0, 0], V(-.2, 1.1, 2.9), V(-.3, .35, 1), [-.1, .05, 0]], dead: [P.psu, inT(-1.3, .86, .55), [0, 0, 0], V(.2, 1.1, 2.7), V(-.4, .3, 1), [-.05, .1, 0], .95],
    stutter: [() => P.monitor(n ? 3.35 : 4.35), n ? V(-2.7, 4.15, -.9) : V(-4.55, 0, -.95), [0, n ? .1 : .14, 0], V(0, .1, .5), V(.12, .06, 1), [0, 0, 0]], hz: [() => P.monitor(n ? 2.9 : 3.35, true), n ? V(-2.7, 0, -.75) : V(-.45, 0, -1.0), [0, n ? .1 : .0, 0], V(0, .1, .6), V(-.12, .08, 1), [0, 0, 0]],
    wifi: [P.router, n ? V(2.35, 5.42, -.4) : V(-.2, 3.92, -2.3), [0, 0, 0], V(0, .1, 1.1), V(-.2, .42, 1), [0, .25, 0]], aim: [P.mouse, n ? V(-1.75, .03, 2.2) : V(-.45, .03, 2.25), [0, 0, 0], V(0, .7, .4), V(.35, 1.0, .75), [.25, .35, 0], 1.12], phone: [P.phone, n ? V(-3.5, .86, 2.0) : V(-6.5, .89, 1.5), [0, n ? .2 : .3, 0], V(0, .3, .7), V(.2, .12, 1), [0, -.2, 0]],
    calls: [P.headset, n ? V(-.25, 5.68, -.3) : V(7.1, 1.03, .9), [0, -.45, 0], V(0, .35, .6), V(-.3, .2, 1), [0, .5, 0], n ? .72 : 1],
  };
  const items = []; for (const id of ids) {
    await rest(); const d = all[id]; if (!d) { items.push(null); continue; } const p = d[0](), o = p.o, k = d[6] || 1; if (id === 'stutter' && !n || id === 'hz') d[1].y = p.foot;
    o.position.copy(d[1]); o.rotation.set(...d[2]); o.scale.setScalar(k); scene.add(o); const inside = ['fps', 'ram', 'slow', 'hot', 'disk', 'dead'].includes(id);
    items.push({ id, o, tick: p.tick, w: p.w * k, h: p.h * k, home: d[1].clone(), hq: o.quaternion.clone(), out: d[1].clone().add(d[3]), oq: new T.Quaternion().setFromEuler(new T.Euler(...d[5])), dir: d[4].clone().normalize(), inside, pull: 0, hot: 0, k, zone: new T.Box3().setFromObject(o), low: id === 'stutter' || id === 'hz' ? p.h * k / 2 - .62 : p.h * k / 2 });
  }
  await rest();
  let W = 1, H = 1, off = [0, 0], base, cur = null, last = 0, shadow = 2, turn = 0, seen = V(9, 9, 9);
  /* Close to a part the room goes out of focus: it is drawn into a texture, blurred and darkened, and the part is drawn sharp on top under its own two studio lights. */
  const half = (o = {}) => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, ...o }), sharp = half({ samples: n ? 2 : 4 }), b1 = half(), b2 = half(), quadCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene(); quad.frustumCulled = false; qs.add(quad);
  const vs = 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
  const blur = new T.ShaderMaterial({ uniforms: { t: { value: null }, d: { value: new T.Vector2() } }, vertexShader: vs, fragmentShader: 'uniform sampler2D t; uniform vec2 d; varying vec2 v; void main() { vec4 c = texture2D(t, v) * .1964; ' + [[1.41, .1748], [3.29, .1210], [5.18, .0650], [7.06, .0271], [8.94, .0089], [10.8, .0050]].map(([o, w]) => `c += (min(texture2D(t, v + d * ${o.toFixed(2)}), 6.) + min(texture2D(t, v - d * ${o.toFixed(2)}), 6.)) * ${w.toFixed(4)};`).join(' ') + ' gl_FragColor = c; }', depthTest: false, depthWrite: false, toneMapped: false });
  const join = new T.ShaderMaterial({ uniforms: { a: { value: sharp.texture }, b: { value: b2.texture }, k: { value: 0 } }, vertexShader: vs, fragmentShader: 'uniform sampler2D a, b; uniform float k; varying vec2 v; void main() { vec3 c = mix(texture2D(a, v).rgb, texture2D(b, v).rgb, smoothstep(0., .55, k)); c *= mix(1., .5, k); gl_FragColor = vec4(c, 1.); #include <tonemapping_fragment>\n#include <colorspace_fragment>\n }'.replace('#include <ton', '\n#include <ton'), depthTest: false, depthWrite: false });
  const pass = (mat, to) => { quad.material = mat; renderer.setRenderTarget(to); renderer.render(qs, quadCam); };
  const studio = [[0xfff2e0, 5.2, -4, 5, 7], [0x5fb8ff, 3.2, 7, 2, -2], [0xffffff, 1.7, 3, 0, 8]].map(([c, k, x, y, z]) => { const l = new T.DirectionalLight(c, 0); l.userData = { k, at: V(x, y, z) }; l.layers.enableAll(); scene.add(l, l.target); return l; });
  scene.traverse((l) => { if (l.isLight) l.layers.enableAll(); });
  const pose = (i) => { // where the camera stands to look at a part (-1: the whole desk)
    if (i < 0 || !items[i]) return base; const it = items[i], tan = Math.tan(cam.fov * Math.PI / 360), a = W / H, d = Math.max(it.w / (2 * tan * a * (n ? .7 : .36)), it.h / (2 * tan * (n ? .23 : .52))); return { p: it.out.clone().addScaledVector(it.dir, d), t: it.out, s: n ? [0, .5 - (84 + .29 * Math.min(W * .74, H * .4)) / H] : [.22, .01] };
  };
  const mix = (a, b, t, lift) => ({ p: a.p.clone().lerp(b.p, t).add(V(0, lift * .25, lift)), t: a.t.clone().lerp(b.t, t), s: [a.s[0] + (b.s[0] - a.s[0]) * t, a.s[1] + (b.s[1] - a.s[1]) * t] });
  const ray = new T.Raycaster(), tmp = V(0, 0, 0);
  const api = {
    size(w, h, dpr) {
      W = w; H = h; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); cam.aspect = w / h; sharp.setSize(w * dpr, h * dpr); b1.setSize(w * dpr / 3, h * dpr / 3); b2.setSize(w * dpr / 3, h * dpr / 3); const tan = Math.tan(cam.fov * Math.PI / 360);
      if (n) { const top = 150, bottom = 62, room = (h - top - bottom) / h, wide = 8.5, tall = 8.3, d = Math.max(wide / (2 * tan * cam.aspect), tall / (2 * tan * room)); base = { p: V(-.35, 5.2 + d * .04, d + .6), t: V(-.35, 2.72, 0), s: [0, -((top - bottom) / 2) / h] }; }
      else { const d = Math.max(16.6 / (2 * tan * cam.aspect), 7.7 / (2 * tan * (h - 150) / h)); base = { p: V(.3, 4.3, d), t: V(.36, 2.42, 0), s: [0, 0] }; }
      scene.fog.near = base.p.z + 6; scene.fog.far = base.p.z + 40;
      cur = null; shadow = 2; seen.x = 999; items.forEach((it) => { if (it) it.pull = 0; });
    },
    /** pos: -1 the whole desk, 0 the first part... Returns how much of the whole desk is in view (0-1) and where each part is on screen. */
    frame(pos, now, mx, my, hover) {
      const t = now / 1000, dt = Math.min(.05, t - last || .016); last = t; const i = Math.floor(pos), q = ease(clamp((pos - i - .3) / .4)), a = pose(Math.min(i, items.length - 1)), b = pose(Math.min(i + 1, items.length - 1));
      const want = mix(a, b, q, i >= 0 && i < items.length - 1 ? Math.sin(Math.PI * q) * 3.2 : 0), f = 1 - Math.pow(.0009, dt);
      if (!cur || still) cur = { p: want.p.clone(), t: want.t.clone(), s: want.s.slice() }; else { cur.p.lerp(want.p, f); cur.t.lerp(want.t, f); cur.s = cur.s.map((v, k) => v + (want.s[k] - v) * f); }
      let near = 0, moving = false, open = 0; items.forEach((it, k) => {
        if (!it) return; const c = ease(clamp((.5 - Math.abs(pos - k)) / .22)), v = still ? c : it.pull + (c - it.pull) * f; if (Math.abs(v - it.pull) > .0008) moving = true; it.pull = v; near = Math.max(near, v); if (it.inside) open = Math.max(open, clamp(v * 1.6)); it.hot += ((hover === k ? 1 : 0) - it.hot) * f;
        const e = ease(clamp(v)); it.o.position.lerpVectors(it.home, it.out, e); if (it.hot > .002) it.o.position.z += it.hot * .22;
        it.o.quaternion.slerpQuaternions(it.hq, it.oq, e); if (e > .01) { it.o.rotateY(Math.sin(t * .8) * .24 * e); it.o.rotateX(Math.sin(t * .6) * .05 * e); it.o.position.y += Math.sin(t * 1.1) * .05 * e; } if (it.id === 'aim') { it.o.position.x += Math.sin(t * 1.9) * .22 * e; }
        it.tick(t, v > .5);
      });
      pc.fans.forEach((x) => { x.spin.rotation.z = -t * 7; }); sign.tick(still ? 0 : t); pc.door.rotation.y = -open * 1.9;
      cam.position.copy(cur.p); const calm = 1 - near; cam.position.x += mx * (.9 * calm + .25); cam.position.y -= my * (.5 * calm + .15); cam.lookAt(cur.t); cam.setViewOffset(W, H, cur.s[0] * W, cur.s[1] * H, W, H); cam.updateMatrixWorld();
      const top = items.reduce((m, x) => (x && x.pull > m.pull ? x : m), { pull: -1 });
      if (moving || shadow > 0) { renderer.shadowMap.needsUpdate = true; shadow--; }
      if (near < .004) { renderer.setRenderTarget(null); renderer.render(scene, cam); }
      else {
        // with the camera at rest the blurred room changes too little to see: it is drawn once every four frames and the part on top always
        const only = (l) => top.o.traverse((m) => m.layers.set(l)), quiet = near > .995 && !moving && shadow <= 0 && seen.distanceToSquared(cam.position) < 4e-6 && ++turn % 4; only(1);
        if (!quiet) { turn = 0; seen.copy(cam.position); renderer.setRenderTarget(sharp); renderer.render(scene, cam);
        [[sharp, .55], [b2, 1], [b2, 1.25]].forEach(([from, r]) => { r *= near; blur.uniforms.t.value = from.texture; blur.uniforms.d.value.set(r / b1.width, 0); pass(blur, b1); blur.uniforms.t.value = b1.texture; blur.uniforms.d.value.set(0, r / b1.height); pass(blur, b2); }); }
        join.uniforms.k.value = near; pass(join, null);
        studio.forEach((l) => { l.intensity = l.userData.k * near; l.position.copy(l.userData.at).applyQuaternion(cam.quaternion).add(top.o.position); l.target.position.copy(top.o.position); l.target.updateMatrixWorld(); });
        cam.layers.set(1); renderer.autoClear = false; renderer.clearDepth(); const bg = scene.background; scene.background = null; renderer.render(scene, cam); scene.background = bg; renderer.autoClear = true; cam.layers.set(0); only(0); studio.forEach((l) => { l.intensity = 0; });
      }
      const at = (v) => { tmp.copy(v).project(cam); return [(tmp.x + 1) / 2 * W, (1 - tmp.y) / 2 * H]; }, c = pc.o.position;
      return { wide: clamp(1 - near * 1.8), pts: items.map((it) => it && at(it.home)), under: items.map((it) => it && at(V(it.home.x, it.home.y - (it.id === 'aim' ? 0 : it.low), it.home.z + (it.id === 'aim' ? .75 : .3)))), left: at(V(c.x - pc.W / 2, 2, c.z + pc.D / 2))[0], right: at(V(c.x + pc.W / 2, 2, c.z + pc.D / 2))[0], foot: at(V(c.x, 0, c.z + pc.D / 2))[1] };
    },
    pick(x, y) { ray.setFromCamera(new T.Vector2(x / W * 2 - 1, 1 - y / H * 2), cam); let hit = -1, far = 1e9; items.forEach((it, i) => { if (!it) return; const p = ray.ray.intersectBox(it.zone, tmp); if (p) { const d = p.distanceTo(ray.ray.origin); if (d < far) { far = d; hit = i; } } }); return hit; },
    info: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles }),
    /** Compiles everything a close-up needs before the first one, off the main thread where the browser can. */
    async warm() { renderer.setRenderTarget(sharp); const done = renderer.compileAsync(scene, cam); renderer.setRenderTarget(null); await done; },
    dispose() { [sharp, b1, b2].forEach((x) => x.dispose()); renderer.dispose(); renderer.forceContextLoss(); },
  };
  cam.position.set(0, 4, 24); cam.updateMatrixWorld(); await rest(); await renderer.compileAsync(scene, cam);
  const maps = new Set(); scene.traverse((o) => { if (o.material) ['map', 'emissiveMap', 'alphaMap'].forEach((k) => { if (o.material[k]) maps.add(o.material[k]); }); }); for (const m of maps) { await rest(); renderer.initTexture(m); }
  await rest(); return api;
};
window.dispatchEvent(new Event('svsetup'));
