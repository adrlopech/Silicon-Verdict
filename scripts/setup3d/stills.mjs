// `node stills.mjs <folder>`: saves every part as a cut-out PNG. scripts/setup3d/stills.py trims them and writes docs/assets/parts/*.webp. Needs the headless browser of remotion_studio.
import { build } from 'esbuild';
import { spawn } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const here = import.meta.dirname, out = process.argv[2], only = process.argv[3]?.split(','); mkdirSync(out, { recursive: true });
const SHOTS = { gpu: [1500, [.22, -.42, .0]], case: [1500, [.1, .42, 0]], cpu: [900, [-.55, .5, .12]], ram: [1100, [.25, .55, .05]], fan: [900, [.1, .55, 0]], ssd: [1000, [-.35, .55, .1]], psu: [900, [.25, .5, 0]], hdd: [900, [-.3, .4, .05]], router: [1100, [.35, .35, 0]], mouse: [800, [.9, .5, 0]], headset: [900, [.1, .5, 0]], phone: [900, [0, .45, .08]], monitor: [1300, [.05, .4, 0]] };
const js = (await build({ entryPoints: [join(here, 'src/stills.js')], bundle: true, format: 'iife', write: false })).outputFiles[0].text;
const page = `<style>@font-face{font-family:Anton;src:url(/anton.woff2)}</style><script>${js.replaceAll('</script', '<\\/script')}</script>`;
const srv = createServer((q, r) => { if (q.url.endsWith('.woff2')) r.end(readFileSync(join(here, '../../docs/assets/fonts/anton.woff2'))); else { r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(page); } }).listen(0, '127.0.0.1'); await new Promise((ok) => srv.on('listening', ok));
const find = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) { const f = find(p); if (f) return f; } else if (e.name === 'chrome-headless-shell') return p; } return null; };
const chrome = spawn(find(join(here, '../../remotion_studio/node_modules/.remotion/chrome-headless-shell')), ['--headless', '--remote-debugging-port=0', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', `--user-data-dir=${mkdtempSync(join(tmpdir(), 'sv-'))}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const ws = new WebSocket(await new Promise((ok) => { let b = ''; chrome.stderr.on('data', (d) => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); })); await new Promise((ok) => { ws.onopen = ok; });
let id = 0; const wait = new Map(); ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { wait.get(m.id)(m.result ?? m.error); wait.delete(m.id); } };
const send = (method, params = {}, sessionId) => new Promise((ok) => { wait.set(++id, ok); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const { targetId } = await send('Target.createTarget', { url: `http://127.0.0.1:${srv.address().port}/` }), { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true }); await new Promise((ok) => setTimeout(ok, 700));
for (const [name, [size, turn]] of Object.entries(SHOTS)) {
  if (only && !only.includes(name)) continue;
  const r = await send('Runtime.evaluate', { expression: `SVStill('${name}', ${size}, ${JSON.stringify(turn)})`, awaitPromise: true, returnByValue: true }, sessionId);
  if (!r.result?.value) { console.log(name, 'FAILED', r.exceptionDetails?.exception?.description); continue; } writeFileSync(join(out, name + '.png'), Buffer.from(r.result.value.split(',')[1], 'base64'));
}
chrome.kill(); srv.close(); process.exit(0);
