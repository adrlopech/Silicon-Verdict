// Materials, shapes and painted textures shared by the whole scene. 1 unit is about 10 cm.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export { T };

export const C = { ink: 0x0a0e18, steel: 0x2a3348, cyan: 0x4dc3ff, blue: 0x1f5bff, yellow: 0xffd60a, red: 0xff2d3d };
const std = (color, roughness, metalness, o = {}) => new T.MeshStandardMaterial({ color, roughness, metalness, ...o });
export const glow = (color, k = 2.2) => new T.MeshStandardMaterial({ color: 0x000000, emissive: color, emissiveIntensity: k, roughness: 1 });
export const M = {
  black: std(0x10141f, .42, .35), matte: std(0x161b28, .78, .1), soft: std(0x0c0f17, .95, 0), steel: std(0x39435a, .34, .85), silver: std(0xc9d2e2, .26, .95), mirror: std(0xe8eef8, .13, 1), gold: std(0xe0a93c, .3, 1), white: std(0xf2f5fb, .35, .02), chip: std(0x07090f, .5, .2),
  pcb: std(0x0a1a4a, .55, .25), rubber: std(0x090b10, .9, 0), dust: std(0x4f4b47, 1, 0), blade: std(0x1b2233, .38, .25, { side: T.DoubleSide }), cyan: glow(C.cyan, 1.5), blue: glow(C.blue, 2.2), yellow: glow(C.yellow, 1.3), red: glow(C.red, 2.4),
};
let detail = 3; export const quality = (n) => { detail = n; };
export const box = (w, h, d, r = .04, seg = detail) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
export const cyl = (r, h, seg = 40, r2 = r) => new T.CylinderGeometry(r, r2, h, seg);
export const put = (parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
export const tube = (parent, pts, r, mat, seg = 40) => put(parent, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), seg, r, 10), mat);
export const group = (parent, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); if (parent) parent.add(g); return g; };

/** Joins the still meshes of a group that share a material: far fewer draw calls. Children marked `live` (they move on their own) are kept. */
export function bake(root) {
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert(), by = new Map(), gone = [];
  (function walk(o) { if (o !== root && o.userData.live) return; if (o.isMesh && !o.isInstancedMesh && !Array.isArray(o.material)) { const k = o.material.uuid + (o.castShadow ? 1 : 0); if (!by.has(k)) by.set(k, []); by.get(k).push(o); } o.children.forEach(walk); })(root);
  by.forEach((list) => {
    if (list.length < 2) return;
    const geos = list.map((m) => { let g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); Object.keys(g.attributes).forEach((a) => { if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a); }); return g.applyMatrix4(m.matrixWorld).applyMatrix4(inv); });
    const one = new T.Mesh(mergeGeometries(geos), list[0].material); one.castShadow = list[0].castShadow; one.receiveShadow = true; root.add(one); gone.push(...list);
  });
  gone.forEach((m) => m.parent.remove(m));
  return root;
}
export const live = (o) => { o.userData.live = true; return o; };

export function paint(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (o.repeat) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...o.repeat); } return t;
}
export const FONT = 'Anton, Impact, "Arial Narrow Bold", sans-serif';
export const label = (w, h, draw, rough = .5) => new T.MeshStandardMaterial({ map: paint(w, h, draw), roughness: rough, metalness: .1, transparent: true });
export const screen = (w, h, draw, k = 1.15) => { const map = paint(w, h, draw); return new T.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: k, roughness: .25 }); };
export const plane = (parent, w, h, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = put(parent, new T.PlaneGeometry(w, h), mat, x, y, z, rx, ry, rz); m.castShadow = false; return m; };
export const halo = (parent, color, size, x, y, z, k = .8) => { // a soft light bloom, without the cost of a post-processing pass
  halo.map ||= paint(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.42)'); r.addColorStop(.6, 'rgba(255,255,255,.09)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  const s = new T.Sprite(new T.SpriteMaterial({ map: halo.map, color, transparent: true, opacity: k, blending: T.AdditiveBlending, depthWrite: false })); s.scale.setScalar(size); s.position.set(x, y, z); parent.add(s); return s;
};
export const rand = (s) => { let a = s; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; };
