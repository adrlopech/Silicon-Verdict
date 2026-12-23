#!/usr/bin/env node
// One small still of every scene of several videos (late in the scene, when everything is on screen) plus their covers. One bundle and one browser for all: about 25 s for a week.
// usage: node scripts/scene_stills.mjs <outDir> <name.json>...   ->   <outDir>/<name>_cover.jpg, <name>_00.jpg, <name>_01.jpg...
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { basename, dirname, join } from 'node:path';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'remotion_studio');
const require = createRequire(join(root, 'package.json'));
const { bundle } = require('@remotion/bundler');
const { selectComposition, renderStill, openBrowser } = require('@remotion/renderer');

const [dir, ...files] = process.argv.slice(2);
if (!files.length) { console.error('usage: node scripts/scene_stills.mjs <outDir> <props.json>...'); process.exit(2); }
const jobs = [];
for (const file of files) {
  const inputProps = JSON.parse(readFileSync(file, 'utf8'));
  const name = join(dir, basename(file, '.json'));
  jobs.push({ inputProps, id: 'Cover', frame: 0, output: `${name}_cover.jpg` });
  let at = 0;
  const counting = new Set(['counter', 'progressBar', 'versus', 'split', 'units']); // their figures count up: the still has to show the final ones
  inputProps.scenes.forEach((s, i) => {
    jobs.push({ inputProps, id: 'MotionGraphic', frame: at + (counting.has(s.type) ? s.durationInFrames - 4 : Math.round(s.durationInFrames * 0.72)), output: `${name}_${String(i).padStart(2, '0')}.jpg` });
    at += s.durationInFrames;
  });
}
const serveUrl = await bundle({ entryPoint: join(root, 'src', 'index.ts'), publicDir: mkdtempSync(join(tmpdir(), 'stills-public-')) });
const browser = await openBrowser('chrome', process.platform === 'darwin' ? { chromiumOptions: { gl: 'angle' } } : {});
let next = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (next < jobs.length) {
    const { inputProps, id, frame, output } = jobs[next++];
    const composition = await selectComposition({ serveUrl, id, inputProps, puppeteerInstance: browser });
    await renderStill({ composition, serveUrl, inputProps, frame, output, scale: 1 / 3, imageFormat: 'jpeg', jpegQuality: 88, puppeteerInstance: browser });
  }
}));
await browser.close({ silent: true });
process.exit(0);
