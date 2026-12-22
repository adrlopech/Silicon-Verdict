#!/usr/bin/env node
// Captures the art of README.md and the share image from the real site: a loop of the home page being scrolled, the seven steps, the deck of formats, the ring of looks.
// usage: python3 -m http.server 8791 --bind 127.0.0.1 --directory docs   (in another terminal)
//        node scripts/make_readme_art.mjs <framesDir>   then   .venv/bin/python scripts/make_readme_art.py <framesDir>
// Uses the headless Chrome that Remotion already installed; about 40 s. Run it after a visible change of the home page.
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = resolve(process.argv[2] ?? '');
if (!process.argv[2]) { console.error('usage: node scripts/make_readme_art.mjs <framesDir>'); process.exit(2); }
mkdirSync(out, { recursive: true });
const URL_HOME = process.env.PORTAL_URL ?? 'http://localhost:8791/index.html';
const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'remotion_studio', 'node_modules', '.remotion', 'chrome-headless-shell');
const find = (dir) => { for (const e of readdirSync(dir, { withFileTypes: true })) { const p = join(dir, e.name); if (e.isDirectory()) { const f = find(p); if (f) return f; } else if (e.name === 'chrome-headless-shell') return p; } return null; };
const chrome = spawn(find(root), ['--headless', '--remote-debugging-port=0', '--hide-scrollbars', `--user-data-dir=${mkdtempSync(join(tmpdir(), 'sv-art-'))}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const guard = setTimeout(() => { console.error('timed out'); chrome.kill(); process.exit(1); }, 100000);
const endpoint = await new Promise((ok) => { let b = ''; chrome.stderr.on('data', (d) => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); });
const ws = new WebSocket(endpoint);
await new Promise((ok) => { ws.onopen = ok; });
let id = 0;
const pending = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { pending.get(m.id)(m.result); pending.delete(m.id); } };
const send = (method, params = {}, sessionId) => new Promise((ok) => { pending.set(++id, ok); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function open(width, height, scale) {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const S = (m, p) => send(m, p, sessionId);
  await S('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile: false });
  await S('Page.navigate', { url: URL_HOME });
  await sleep(3500);
  return {
    run: async (js) => (await S('Runtime.evaluate', { expression: `(async()=>{${js}})()`, awaitPromise: true, returnByValue: true })).result.value,
    shot: async (name, type = 'png') => writeFileSync(join(out, `${name}.${type === 'png' ? 'png' : 'jpg'}`), Buffer.from((await S('Page.captureScreenshot', { format: type, ...(type === 'jpeg' ? { quality: 92 } : {}) })).data, 'base64')),
    close: () => send('Target.closeTarget', { targetId }),
  };
}
const HIDE_NAV = "document.querySelector('.pill-wrap').style.display='none';";
const at = (sel, k) => `const r=document.querySelector('${sel}').getBoundingClientRect();scrollTo({top:r.top+scrollY+(r.height-innerHeight)*${k},behavior:'instant'});await new Promise(o=>setTimeout(o,1200));`;

// 1. the loop: the hero comes apart and the Short plays (124 frames at 12 fps); it rests on the first and the last frame
const page = await open(1280, 720, 0.75);
const end = await page.run("return document.querySelector('.stage').offsetHeight - innerHeight");
const FRAMES = 112;
for (let i = 0; i < FRAMES; i++) {
  await page.run(`scrollTo({top:${Math.round((end * i) / (FRAMES - 1))},behavior:'instant'});await new Promise(o=>setTimeout(o,90));`);
  await page.shot(`loop_${String(i).padStart(3, '0')}`, 'jpeg');
}
await page.close();

// 2. stills
const still = await open(1440, 810, 1.25);
await still.run(`${HIDE_NAV}${at('.deck', 0.5)}`); await still.shot('formats');
await still.run(`${at('.looks', 0.66)}`); await still.shot('looks');
await still.close();
const share = await open(1200, 630, 1);
await share.run(`${HIDE_NAV}document.querySelector('.hint').style.display='none';document.querySelector('.hero-copy').style.paddingTop='44px';`); await share.shot('share');
await share.close();
clearTimeout(guard);
ws.close(); chrome.kill();
console.log(`captured in ${out}`);
process.exit(0);
