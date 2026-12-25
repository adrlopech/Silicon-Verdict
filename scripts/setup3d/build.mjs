// `npm run build`: bundles the 3D desk into docs/setup3d.js. three.js is taken from its sources, so what the scene never uses stays out: virtual reality and the shaders of materials it does not have.
import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';

const NO_SHADER = /ShaderLib\/(meshlambert|meshphong|meshtoon|meshmatcap|meshnormal|points|linedashed|equirect|shadow|distance)\.glsl\.js$/;
const slim = {
  name: 'slim-three',
  setup(b) {
    b.onResolve({ filter: /^three$/ }, () => b.resolve('three/src/Three.js', { resolveDir: import.meta.dirname, kind: 'import-statement' }));
    b.onLoad({ filter: NO_SHADER }, () => ({ contents: "export const vertex = ''; export const fragment = '';" }));
    b.onLoad({ filter: /WebXRManager\.js$/ }, () => ({ contents: 'export class WebXRManager { constructor() { this.enabled = this.isPresenting = this.cameraAutoUpdate = false; } addEventListener() {} removeEventListener() {} setAnimationLoop() {} getSession() { return null; } hasDepthSensing() { return false; } getEnvironmentBlendMode() {} getDepthSensingMesh() {} getFoveation() {} dispose() {} }' }));
    b.onLoad({ filter: /\.glsl\.js$/ }, async ({ path }) => ({ contents: NO_SHADER.test(path) ? '' : (await readFile(path, 'utf8')).replace(/\/\/(?!\s*#)[^\n`]*$/gm, '').replace(/^[ \t]+/gm, '').replace(/\n{2,}/g, '\n') }));
  },
};
const out = process.argv[2] || new URL('../../docs/setup3d.js', import.meta.url).pathname.replace(/%20/g, ' ');
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: 'es2020', legalComments: 'inline', outfile: out, plugins: [slim], logLevel: 'info', absWorkingDir: import.meta.dirname });
