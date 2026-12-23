import React from 'react';
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MONO, SANS } from './fonts';
import { useSceneCtx } from './looks';
import { EASE_OUT, clamp, fit, useTheme } from './primitives';
import { HEIGHT, MotionScene, SAFE_BOTTOM, WIDTH } from './types';

/**
 * The hero of the cold open: the thing the video is about, drawn big and solid under the headline from frame 0, so a viewer without sound knows the topic before reading.
 * It has two beats: it floats and works (fans spin, memory lights up) and, when the hook turns (scene.beatCue, set from the voice timing), it lunges at the viewer:
 * a red glitch when the line is bad news, a light sweep when it is not. Only the object moves; the headline stays still.
 */
/** The hook and the scenes of the body share the same objects; ActionKind are the things a viewer DOES or notices (a receipt, a rattling fan), used only in the body. */
export type ActionKind = 'bsod' | 'lowres' | 'hires' | 'paste' | 'dust' | 'receipt' | 'plug' | 'thermo' | 'fan' | 'power' | 'taskmgr' | 'toggle' | 'lens' | 'tag';
export type HeroKind = ActionKind | 'gpu' | 'ram' | 'cpu' | 'ssd' | 'hdd' | 'monitor' | 'mouse' | 'keyboard' | 'cable' | 'tower' | 'browser' | 'router' | 'gamepad' | 'phone';

// first match wins, tried on the headline first, then on what is said: the specific part before the generic "PC"
const RULES: [RegExp, HeroKind][] = [
  [/\b(gpus?|graphics cards?|rtx|gtx|radeon|geforce|vram)\b/i, 'gpu'],
  [/\b(ram|ddr\d?|memory|dimm)\b/i, 'ram'],
  [/\b(cpus?|processors?|ryzen|core (i\d|ultra)|intel|amd|cores?|silicon|transistors?|nanomet\w+|cache|chips?)\b/i, 'cpu'],
  [/\b(hard drives?|hdds?|platters?)\b/i, 'hdd'],
  [/\b(ssds?|nvme|m\.2|storage|drives?)\b/i, 'ssd'],
  [/\b(browsers?|chrome|firefox|tabs?|websites?|web|internet explorer)\b/i, 'browser'],
  [/\b(mouse|mice|dpi|polling|cursor|pointer)\b/i, 'mouse'],
  [/\b(keyboards?|(?<!the )keys?|key ?caps?|switches|typing)\b/i, 'keyboard'],
  [/\b(cables?|usb\S*|hdmi|displayport|thunderbolt|connectors?|chargers?)\b/i, 'cable'],
  [/\b(wi-?fi|routers?|internet|ping|network|bandwidth|mesh)\b/i, 'router'],
  [/\b(phones?|iphone|android|battery|batteries)\b/i, 'phone'],
  [/\b(ps\d|playstation|xbox|consoles?|controllers?|nintendo)\b/i, 'gamepad'],
  [/\b(monitors?|screens?|displays?|hertz|hz|refresh|oled|4k|1440p|1080p|resolution|pixels?|upscal\w*|dlss|fsr)\b/i, 'monitor'],
  [/\b(pcs?|computers?|desktop|build|fps|laptop|games?|gaming)\b/i, 'tower'],
];
// what the viewer does or notices, tried before the hardware nouns ("clean the dust" beats "PC")
const ACTIONS: [RegExp, ActionKind][] = [
  [/\b(thermal paste|repaste\w*|paste)\b/i, 'paste'],
  [/\b(dust\w*|compressed air|air ?flow)\b/i, 'dust'],
  [/\b(receipts?|warrant\w+|invoices?|refunds?)\b/i, 'receipt'],
  [/\b(power (?:connectors?|cables?|suppl\w+)|psu|12v\S*|fully seated|plug(?:ged)? (?:it |them )?in)\b/i, 'plug'],
  [/\b(temperatures?|temps?|heat\w*|hot|degrees|overheat\w*|throttl\w*|cooler|warm)\b/i, 'thermo'],
  [/\b(fans?|rattl\w*|noisy|loud)\b/i, 'fan'],
  [/\b(restart\w*|reboot\w*|shut(?:ting)? down|power off|power button)\b/i, 'power'],
  [/\b(task manager|startup|background apps?|benchmarks?|stress test)\b/i, 'taskmgr'],
  [/\b(settings?|enabl\w+|disabl\w+|turn(?:ed)? on|turn(?:ed)? off|toggle|xmp|expo|untick|checkbox|bios)\b/i, 'toggle'],
  [/\b(look closely|inspect\w*|fakes?|scams?|relabel\w*|real model)\b/i, 'lens'],
];
const MONEY = /\b(prices?|money|cheap\w*|expensive|euros?|dollars?|spend|pay|costs?|buy|budget|deals?|value|worth)\b/i; // said all the time: it only counts in a headline

const inHeadline = new Set(['bigText', 'textWithAccent', 'card', 'rank']); // text scenes: they always show something, the video's own subject when nothing else is named
const IF_NAMED = new Set(['counter', 'progressBar', 'verdict', 'list']);

const actionOf = (hay: string) => ACTIONS.find(([re]) => re.test(hay))?.[1];
const nounOf = (hay: string) => RULES.find(([re]) => re.test(hay))?.[1];

export interface SceneObject { kind: HeroKind; variant: number; bad: boolean }
/** The object of every scene: the headline decides, then the accent, then the narration, then the subject of the video. `variant` changes the framing each time an object comes back; two scenes in a row never turn red. */
export const objectsFor = (scenes: MotionScene[], title = ''): (SceneObject | null)[] => {
  const main = heroFor(scenes[0], title) ?? nounOf(title) ?? null;
  const seen: Record<string, number> = {};
  let lastBad = false;
  return scenes.map((s, i) => {
    let kind: HeroKind | null | undefined;
    if (i === 0) kind = heroFor(s, title);
    else if (inHeadline.has(s.type) || IF_NAMED.has(s.type)) {
      const [text, accent, said] = [s.text, s.accentText ?? '', s.narration ?? ''];
      kind = actionOf(text) ?? nounOf(text) ?? actionOf(accent) ?? nounOf(accent) ?? (MONEY.test(`${text} ${accent}`) ? 'tag' : undefined) ?? actionOf(said) ?? nounOf(said) ?? (inHeadline.has(s.type) ? main : null);
    }
    if (!kind) return null;
    const variant = seen[kind] ?? 0;
    seen[kind] = variant + 1;
    const said = s.narration ?? '';
    const bad = !(i === 0 && heroPair(s.text)) && BAD.test(said) && !GOOD.test(said) && !lastBad;
    lastBad = bad;
    return { kind, variant, bad };
  });
};

const HERO_SCENES = new Set(['bigText', 'textWithAccent']);

export const heroFor = (scene: MotionScene | undefined, title = ''): HeroKind | null => {
  if (!scene || !HERO_SCENES.has(scene.type)) return null;
  for (const hay of [[scene.text, scene.accentText].filter(Boolean).join(' '), title, scene.narration ?? '']) for (const [re, k] of RULES) if (re.test(hay)) return k;
  return null;
};

/** "Intel or AMD?" / "PS5 vs Xbox": two objects face each other, each with its name. */
export const heroPair = (text: string): [string, string] | null => {
  const m = text.replace(/[?!.]+\s*$/, '').match(/^(.{2,14}?)\s+(?:or|vs\.?|versus)\s+(.{2,14})$/i);
  return m ? [m[1].trim(), m[2].trim()] : null;
};

const BAD = /\b(wast\w+|dead|scams?|fakes?|slow\w*|stutter\w*|los(?:e|es|ing)|wrong|kill\w*|break\w*|broken|worse|worst|never|cannot|can't|barely|crash\w*|hurt\w*|cost you(?! nothing)|myths?|lies?|lying|useless|overheat\w*|throttl\w*|fail\w*|same fps)\b/i;
const GOOD = /\b(free|cost you nothing)\b/i; // "your slow PC needs a free fix" is good news

type D = { a: string; b: string; f: number; label?: string; h?: number }; // h: 0 before the scene's second beat, 1 after it
const BODY = 'url(#hbody)', METAL = 'url(#hmetal)', GOLD = '#D9A94A', EDGE = 'rgba(210,228,255,0.38)', DARK = '#070B14';

const Fan: React.FC<{ x: number; y: number; r: number; f: number; a: string; dir?: number }> = ({ x, y, r, f, a, dir = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={DARK} stroke={EDGE} strokeWidth={3} />
    <circle r={r - 7} fill="none" stroke={a} strokeOpacity={0.55} strokeWidth={3} />
    <g transform={`rotate(${f * 11 * dir})`}>
      {Array.from({ length: 9 }).map((_, i) => <path key={i} transform={`rotate(${i * 40})`} d={`M0 ${-r * 0.24} C ${r * 0.34} ${-r * 0.42} ${r * 0.42} ${-r * 0.7} ${r * 0.16} ${-r * 0.86} C ${r * 0.02} ${-r * 0.66} ${-r * 0.1} ${-r * 0.5} 0 ${-r * 0.24}Z`} fill="url(#hblade)" />)}
    </g>
    <circle r={r * 0.27} fill={METAL} stroke={DARK} strokeWidth={3} />
  </g>
);
const pins = (x: number, y: number, n: number, step: number, h: number, skip = -1) => Array.from({ length: n }).map((_, i) => (i === skip ? null : <rect key={i} x={x + i * step} y={y} width={step * 0.62} height={h} rx={2} fill={GOLD} />));

/** A monitor with a mountain under a sun, as big square pixels (cell > 0) or smooth. */
const PixelScreen: React.FC<{ a: string; b: string; cell: number }> = ({ a, b, cell }) => {
  const ridge = (x: number) => 214 + Math.abs(((x + 60) % 340) - 170) * 0.92 - 60 * Math.max(0, Math.sin(x / 130));
  const front = (x: number) => 318 + Math.abs(((x + 210) % 420) - 210) * 0.34;
  const colour = (x: number, y: number) => (y > front(x) ? '#071233' : y > ridge(x) ? (y < ridge(x) + 34 ? '#FFFFFF' : b) : Math.hypot(x - 620, y - 124) < 62 ? '#FFD60A' : a);
  return (
    <>
      <path d="M390 410 H510 L530 484 H370Z" fill={METAL} /><rect x={290} y={480} width={320} height={20} rx={10} fill={METAL} />
      <rect x={50} y={4} width={800} height={426} rx={22} fill={BODY} stroke={EDGE} strokeWidth={5} />
      {Array.from({ length: Math.ceil(376 / (cell || 4)) }).map((_, r) =>
        Array.from({ length: Math.ceil(756 / (cell || 4)) }).map((_, c) => {
          const k = cell || 4;
          const x = 72 + c * k, y = 26 + r * k;
          return <rect key={`${r}-${c}`} x={x} y={y} width={Math.min(k, 828 - x) + (cell ? -2 : 0.6)} height={Math.min(k, 402 - y) + (cell ? -2 : 0.6)} fill={colour(x + k / 2, y + k / 2)} />;
        }),
      )}
    </>
  );
};

// every object is drawn in a 900 x 520 box
const DRAW: Record<HeroKind, React.FC<D>> = {
  gpu: ({ a, f }) => (
    <>
      <rect x={22} y={92} width={26} height={340} rx={5} fill={METAL} />
      {[130, 200, 270].map((y) => <rect key={y} x={28} y={y} width={14} height={44} rx={3} fill={DARK} />)}
      <rect x={150} y={392} width={430} height={34} fill="#0E3A2E" />
      {pins(160, 402, 34, 12, 30, 9)}
      <path d="M48 118 Q48 100 66 100 H826 L872 146 V372 Q872 396 848 396 H66 Q48 396 48 378Z" fill={BODY} stroke={EDGE} strokeWidth={3} />
      <path d="M330 100 L390 396 M600 100 L540 396" stroke="rgba(255,255,255,0.09)" strokeWidth={5} />
      <rect x={640} y={82} width={96} height={22} rx={5} fill={DARK} stroke={EDGE} strokeWidth={2} />
      <Fan x={186} y={248} r={118} f={f} a={a} /><Fan x={460} y={248} r={118} f={f} a={a} dir={-1} /><Fan x={734} y={248} r={118} f={f} a={a} />
      <rect x={70} y={108} width={740} height={7} rx={3.5} fill={a} opacity={0.75 + 0.25 * Math.sin(f / 7)} style={{ filter: `drop-shadow(0 0 14px ${a})` }} />
    </>
  ),
  ram: ({ a, b, f }) => (
    <>
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(${k ? 0 : 26} ${k ? 78 : -42})`} opacity={k ? 1 : 0.82}>
          <rect x={30} y={296} width={820} height={58} fill="#0E3A2E" />
          {pins(46, 318, 56, 14, 38, 30)}
          <path d="M30 150 L66 112 H380 L404 134 H496 L520 112 H814 L850 150 V310 H30Z" fill={BODY} stroke={EDGE} strokeWidth={3} />
          <path d="M66 196 H300 L336 270 H66Z M834 196 H600 L564 270 H834Z" fill="rgba(255,255,255,0.055)" />
          {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={72 + i * 47.5} y={i > 6 && i < 9 ? 142 : 122} width={42} height={16} rx={5} fill={i % 2 ? a : b} opacity={0.3 + 0.7 * Math.max(0, Math.sin(f / 6 - i * 0.5 - k))} style={{ filter: `drop-shadow(0 0 10px ${a})` }} />)}
          <text x={450} y={252} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={54} letterSpacing={10} fill="rgba(235,243,255,0.9)">RAM</text>
        </g>
      ))}
    </>
  ),
  cpu: ({ a, f, label }) => (
    <>
      <rect x={215} y={25} width={470} height={470} rx={16} fill="#0D2F3B" stroke={EDGE} strokeWidth={3} />
      {Array.from({ length: 4 }).map((_, s) => <g key={s} transform={`rotate(${s * 90} 450 260)`}>{pins(240, 34, 24, 17.6, 15)}</g>)}
      <path d="M296 84 H604 L626 106 V414 L604 436 H296 L274 414 V106Z" fill={METAL} stroke="rgba(255,255,255,0.55)" strokeWidth={3} />
      <path d={`M${274 + ((f * 9) % 520) - 120} 436 l90 0 l110 -352 l-90 0Z`} fill="#FFFFFF" opacity={0.17} clipPath="url(#hihs)" />
      <text x={450} y={262} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={fit(86, (label ?? 'CPU').length, 310, 0.66, 30)} fill="#142033">{(label ?? 'CPU').toUpperCase()}</text>
      {[300, 324, 348].map((y, i) => <rect key={y} x={450 - [110, 84, 56][i]} y={y} width={[220, 168, 112][i]} height={8} rx={4} fill="#142033" opacity={0.32} />)}
      <path d="M234 476 l26 0 l-26 -26Z" fill={GOLD} />
      <rect x={215} y={25} width={470} height={470} rx={16} fill="none" stroke={a} strokeWidth={5} opacity={0.35 + 0.35 * Math.sin(f / 8)} style={{ filter: `drop-shadow(0 0 18px ${a})` }} />
    </>
  ),
  ssd: ({ a, f }) => (
    <>
      <path d="M70 168 H836 V230 A26 26 0 0 0 836 290 V352 H70Z" fill="#0D2F3B" stroke={EDGE} strokeWidth={3} />
      {pins(36, 0, 0, 0, 0)}
      {Array.from({ length: 13 }).map((_, i) => (i === 3 ? null : <rect key={i} x={34} y={176 + i * 13.4} width={40} height={8.5} rx={2} fill={GOLD} />))}
      <rect x={124} y={194} width={128} height={132} rx={8} fill={METAL} /><rect x={286} y={208} width={96} height={104} rx={6} fill={DARK} stroke={EDGE} strokeWidth={2} />
      {[416, 606].map((x, i) => <g key={x}><rect x={x} y={186} width={168} height={148} rx={9} fill={BODY} stroke={EDGE} strokeWidth={2} />{Array.from({ length: 12 }).map((_, j) => <rect key={j} x={x + 18 + (j % 4) * 34} y={206 + Math.floor(j / 4) * 38} width={26} height={28} rx={4} fill={a} opacity={(f / 3 - i * 12) % 30 > j ? 0.85 : 0.14} />)}</g>)}
    </>
  ),
  hdd: ({ a, f }) => (
    <>
      <rect x={130} y={20} width={640} height={480} rx={26} fill={BODY} stroke={EDGE} strokeWidth={4} />
      <circle cx={400} cy={260} r={206} fill={METAL} stroke="rgba(255,255,255,0.6)" strokeWidth={3} />
      <g transform={`rotate(${f * 14} 400 260)`}><path d="M400 260 L400 60 A200 200 0 0 1 500 87Z M400 260 L400 460 A200 200 0 0 1 300 433Z" fill="#FFFFFF" opacity={0.22} /></g>
      {[160, 120, 84].map((r) => <circle key={r} cx={400} cy={260} r={r} fill="none" stroke="#142033" strokeOpacity={0.18} strokeWidth={2} />)}
      <circle cx={400} cy={260} r={48} fill={DARK} stroke={EDGE} strokeWidth={3} />
      <g transform={`rotate(${Math.sin(f / 5) * 9} 690 420)`}><path d="M690 396 L486 250 L474 268 L672 444Z" fill="#C9D4E6" stroke={DARK} strokeWidth={3} /><circle cx={480} cy={259} r={11} fill={a} style={{ filter: `drop-shadow(0 0 12px ${a})` }} /><circle cx={690} cy={420} r={40} fill={METAL} stroke={DARK} strokeWidth={4} /></g>
    </>
  ),
  monitor: ({ a, b, f }) => (
    <>
      <path d="M390 410 H510 L530 484 H370Z" fill={METAL} /><rect x={290} y={480} width={320} height={20} rx={10} fill={METAL} />
      <rect x={70} y={14} width={760} height={410} rx={20} fill={BODY} stroke={EDGE} strokeWidth={4} />
      <rect x={90} y={34} width={720} height={362} rx={8} fill={DARK} />
      <g clipPath="url(#hscreen)">
        <rect x={90} y={34} width={720} height={362} fill="url(#hsky)" /><circle cx={600} cy={150} r={62} fill={a} opacity={0.85} />
        {[0, 1, 2].map((l) => <path key={l} transform={`translate(${-((f * (2 + l * 3)) % 360)} 0)`} d={`M90 396 ${Array.from({ length: 14 }).map((_, i) => `L${90 + i * 90} ${[250, 292, 338][l] - (i % 4 === 1 ? [90, 60, 34][l] : i % 4 === 3 ? [46, 34, 18][l] : 0)}`).join(' ')} L1300 396Z`} fill={[b, '#0B2352', '#050B18'][l]} opacity={l ? 1 : 0.55} />)}
        <path d="M450 188v54M423 215h54" stroke="#FFFFFF" strokeWidth={4} opacity={0.9} />
      </g>
    </>
  ),
  mouse: ({ a, f }) => (
    <>
      <path d="M450 92 C450 40 520 40 540 6" stroke="#1B2436" strokeWidth={14} fill="none" />
      <path d="M450 84 C570 84 606 170 606 290 C606 420 548 506 450 506 C352 506 294 420 294 290 C294 170 330 84 450 84Z" fill={BODY} stroke={EDGE} strokeWidth={4} />
      <path d="M450 86 V252 M300 258 Q450 300 600 258" stroke={DARK} strokeWidth={6} fill="none" />
      <rect x={428} y={128} width={44} height={96} rx={22} fill={DARK} stroke={a} strokeWidth={4} /><rect x={438} y={140 + ((f * 3) % 50)} width={24} height={14} rx={6} fill={a} />
      <path d="M316 360 Q450 540 584 360" stroke={a} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7 + 0.3 * Math.sin(f / 7)} style={{ filter: `drop-shadow(0 0 16px ${a})` }} />
    </>
  ),
  keyboard: ({ a, f }) => (
    <>
      <rect x={14} y={86} width={872} height={350} rx={26} fill={BODY} stroke={EDGE} strokeWidth={4} />
      {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 12 }).map((_, c) => {
        const down = Math.floor(f / 5) % 48 === (r * 31 + c * 7) % 48 || Math.floor(f / 5 + 20) % 48 === (r * 13 + c * 5) % 48;
        return <rect key={`${r}${c}`} x={40 + c * 69} y={112 + r * 62 + (down ? 5 : 0)} width={60} height={53} rx={10} fill={down ? a : '#202B40'} stroke="rgba(255,255,255,0.16)" strokeWidth={2} style={down ? { filter: `drop-shadow(0 0 18px ${a})` } : undefined} />;
      }))}
      <rect x={247} y={362} width={404} height={50} rx={10} fill="#202B40" stroke="rgba(255,255,255,0.16)" strokeWidth={2} />
    </>
  ),
  cable: ({ a, f }) => {
    const d = 'M250 150 C520 150 380 390 650 390';
    return (
      <>
        <path d={d} stroke="#1B2436" strokeWidth={46} fill="none" /><path d={d} stroke="rgba(255,255,255,0.12)" strokeWidth={10} fill="none" transform="translate(0 -10)" />
        <path d={d} stroke={a} strokeWidth={12} fill="none" strokeDasharray="34 74" strokeDashoffset={-f * 9} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 14px ${a})` }} />
        {[0, 1].map((k) => <g key={k} transform={k ? 'rotate(180 450 270)' : undefined}><rect x={84} y={88} width={180} height={124} rx={22} fill={BODY} stroke={EDGE} strokeWidth={4} /><rect x={6} y={112} width={84} height={76} rx={k ? 34 : 6} fill={METAL} stroke={DARK} strokeWidth={3} /><rect x={20} y={142} width={56} height={16} rx={5} fill={DARK} /></g>)}
      </>
    );
  },
  tower: ({ a, b, f }) => (
    <>
      <rect x={210} y={8} width={480} height={500} rx={20} fill={BODY} stroke={EDGE} strokeWidth={4} />
      <rect x={236} y={34} width={336} height={440} rx={12} fill={DARK} stroke={a} strokeOpacity={0.5} strokeWidth={3} />
      <Fan x={334} y={122} r={64} f={f} a={a} />
      {[420, 446, 472, 498].map((x, i) => <rect key={x} x={x} y={70} width={16} height={108} rx={3} fill={i % 2 ? a : b} opacity={0.45 + 0.5 * Math.max(0, Math.sin(f / 7 - i))} />)}
      <rect x={252} y={238} width={300} height={82} rx={10} fill="#202B40" stroke={EDGE} strokeWidth={2} /><Fan x={322} y={279} r={34} f={f} a={a} /><Fan x={404} y={279} r={34} f={f} a={a} /><Fan x={486} y={279} r={34} f={f} a={a} />
      <rect x={252} y={366} width={300} height={90} rx={8} fill="#161F31" />
      {[96, 232, 368].map((y) => <Fan key={y} x={632} y={y} r={46} f={f} a={a} dir={-1} />)}
      <circle cx={632} cy={456} r={13} fill={a} style={{ filter: `drop-shadow(0 0 12px ${a})` }} />
    </>
  ),
  browser: ({ a, b, f }) => (
    <>
      <rect x={60} y={14} width={780} height={490} rx={24} fill={BODY} stroke={EDGE} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={176 + i * 156} y={30} width={146} height={48} rx={12} fill={i === Math.floor(f / 18) % 4 ? '#33435F' : '#18233A'} />)}
      {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => <circle key={c} cx={92 + i * 28} cy={52} r={9} fill={c} />)}
      <rect x={82} y={92} width={736} height={46} rx={23} fill={DARK} /><rect x={112} y={110} width={260} height={10} rx={5} fill="rgba(255,255,255,0.5)" />
      <rect x={82} y={146} width={736 * Math.min(1, ((f * 2.2) % 130) / 100)} height={6} rx={3} fill={a} />
      <rect x={82} y={168} width={420} height={200} rx={12} fill={b} opacity={0.8} /><path d="M262 226 l78 42 l-78 42Z" fill="#FFFFFF" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={526} y={176 + i * 40} width={[280, 240, 290, 200, 250][i]} height={18} rx={9} fill="rgba(220,232,255,0.28)" />)}
      {[0, 1, 2].map((i) => <rect key={i} x={82 + i * 250} y={392} width={236} height={90} rx={12} fill="#24324D" />)}
    </>
  ),
  router: ({ a, f }) => (
    <>
      {[190, 350, 550, 710].map((x, i) => <rect key={x} x={x - 13} y={150} width={26} height={210} rx={13} fill="#1B2436" stroke={EDGE} strokeWidth={2} transform={`rotate(${[-14, -5, 5, 14][i]} ${x} 360)`} />)}
      {[0, 1, 2].map((i) => { const t = ((f / 34 + i / 3) % 1); return <path key={i} d={`M${450 - 70 - t * 190} ${190 - t * 110} Q450 ${90 - t * 170} ${450 + 70 + t * 190} ${190 - t * 110}`} stroke={a} strokeWidth={13} fill="none" strokeLinecap="round" opacity={(1 - t) * 0.95} />; })}
      <path d="M130 350 H770 L836 440 Q840 486 800 486 H100 Q60 486 64 440Z" fill={BODY} stroke={EDGE} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={350 + i * 50} cy={440} r={10} fill={a} opacity={random(`r${i}${Math.floor(f / 4)}`) > 0.4 ? 1 : 0.2} style={{ filter: `drop-shadow(0 0 10px ${a})` }} />)}
    </>
  ),
  gamepad: ({ a, f, label }) => (
    <>
      <path d="M250 96 H650 C770 96 846 250 850 380 C852 470 780 500 724 446 L640 356 H260 L176 446 C120 500 48 470 50 380 C54 250 130 96 250 96Z" fill={BODY} stroke={EDGE} strokeWidth={4} />
      <path d="M214 176h44v44h44v44h-44v44h-44v-44h-44v-44h44Z" fill="#2B3954" stroke={EDGE} strokeWidth={2} />
      {[[666, 184], [722, 240], [610, 240], [666, 296]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={25} fill={Math.floor(f / 9) % 4 === i ? a : '#2B3954'} stroke={EDGE} strokeWidth={2} />)}
      {[370, 530].map((x, i) => <g key={x}><circle cx={x} cy={308} r={50} fill={DARK} stroke={EDGE} strokeWidth={3} /><circle cx={x + Math.sin(f / 9 + i * 2) * 13} cy={308 + Math.cos(f / 11 + i) * 11} r={35} fill={METAL} /></g>)}
      <rect x={380} y={126} width={140} height={92} rx={14} fill={DARK} stroke={a} strokeWidth={4} />
      {label && <text x={450} y={184} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={fit(40, label.length, 124, 0.62, 18)} fill="#FFFFFF">{label}</text>}
    </>
  ),
  // screens drawn for the covers: a crashed one, and the same landscape with few and with many pixels
  bsod: () => (
    <>
      <path d="M390 410 H510 L530 484 H370Z" fill={METAL} /><rect x={290} y={480} width={320} height={20} rx={10} fill={METAL} />
      <rect x={50} y={4} width={800} height={426} rx={22} fill={BODY} stroke={EDGE} strokeWidth={5} /><rect x={72} y={26} width={756} height={376} rx={8} fill="#0A6CFF" />
      <text x={130} y={214} fontFamily={SANS} fontWeight={800} fontSize={190} fill="#FFFFFF">:(</text>
      {[[130, 262, 470], [130, 298, 400], [130, 334, 250]].map(([x, y, w]) => <rect key={y} x={x} y={y} width={w} height={17} rx={8} fill="#FFFFFF" opacity={0.85} />)}
      {Array.from({ length: 49 }).map((_, i) => (random(`qr${i}`) > 0.45 ? <rect key={i} x={668 + (i % 7) * 16} y={256 + Math.floor(i / 7) * 16} width={15} height={15} fill="#FFFFFF" /> : null))}
    </>
  ),
  lowres: ({ a, b }) => <PixelScreen a={a} b={b} cell={48} />,
  hires: ({ a, b }) => <PixelScreen a={a} b={b} cell={0} />,
  paste: ({ a, b, f, h = 0 }) => (
    <>
      <DRAW.cpu a={a} b={b} f={0} label=" " />
      <path d={`M450 ${260 - 40 - 84 * h} C ${510 + 80 * h} ${214 - 60 * h} ${506 + 86 * h} ${300 + 62 * h} 450 ${300 + 84 * h} C ${394 - 86 * h} ${306 + 62 * h} ${390 - 80 * h} ${214 - 60 * h} 450 ${260 - 40 - 84 * h}Z`} fill="#8793A8" stroke="#DDE5F2" strokeWidth={4} />
      <g transform={`translate(${70 * h} ${-60 * h}) rotate(38 500 200)`}><rect x={470} y={-70} width={62} height={210} rx={14} fill="#EEF3FB" stroke={DARK} strokeWidth={3} /><rect x={478} y={-6 + 40 * h} width={46} height={140 - 40 * h} rx={8} fill="#8793A8" /><path d="M486 140h30l-9 50h-12Z" fill={DARK} /><rect x={490} y={-150 + 60 * h} width={22} height={90} fill={a} /><rect x={468} y={-164 + 60 * h} width={66} height={18} rx={6} fill={a} /></g>
    </>
  ),
  dust: ({ a, f, h = 0 }) => (
    <>
      <rect x={210} y={10} width={480} height={500} rx={40} fill={BODY} stroke={EDGE} strokeWidth={4} />
      <Fan x={450} y={260} r={214} f={f * (0.15 + 0.85 * h)} a={a} />
      {Array.from({ length: 34 }).map((_, i) => {
        const an = random(`da${i}`) * 6.283, d = 40 + random(`dd${i}`) * 190, r = 16 + random(`dr${i}`) * 30, out = h * (420 + random(`do${i}`) * 420);
        return <ellipse key={i} cx={450 + Math.cos(an) * (d + out)} cy={260 + Math.sin(an) * (d + out * 0.6)} rx={r} ry={r * 0.66} transform={`rotate(${an * 57} ${450 + Math.cos(an) * (d + out)} ${260 + Math.sin(an) * (d + out * 0.6)})`} fill={i % 3 ? '#A39A8C' : '#7F776B'} opacity={0.88 * (1 - h * 0.85)} />;
      })}
    </>
  ),
  receipt: ({ a, f, h = 0 }) => (
    <>
      <path d={`M270 10 H630 V${500} ${Array.from({ length: 12 }).map((_, i) => `L${630 - (i + 1) * 30} ${i % 2 ? 500 : 478}`).join(' ')} Z`} fill="#F7F9FD" stroke="#AEBBD0" strokeWidth={3} />
      <rect x={340} y={44} width={220} height={24} rx={8} fill="#17213A" />
      {[104, 146, 188, 230].map((y, i) => <g key={y}><rect x={304} y={y} width={[150, 190, 120, 170][i]} height={15} rx={7} fill="#93A1BA" /><rect x={540} y={y} width={56} height={15} rx={7} fill="#93A1BA" /></g>)}
      <path d="M304 278 H596" stroke="#93A1BA" strokeWidth={4} strokeDasharray="10 8" /><rect x={304} y={300} width={110} height={24} rx={8} fill="#17213A" /><rect x={510} y={300} width={86} height={24} rx={8} fill="#17213A" />
      {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={318 + i * 9} y={400} width={random(`bc${i}`) > 0.5 ? 6 : 3} height={56} fill="#17213A" />)}
      <g transform={`translate(560 350) rotate(-14) scale(${2.2 - 1.2 * h})`} opacity={h}><circle r={78} fill="none" stroke={a} strokeWidth={11} /><path d="M-36 2 L-10 30 L40 -28" fill="none" stroke={a} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /></g>
      <rect x={270} y={10 + ((f * 4) % 470)} width={360} height={5} fill={a} opacity={0.35 * (1 - h)} />
    </>
  ),
  plug: ({ a, h = 0 }) => (
    <>
      <rect x={560} y={110} width={300} height={300} rx={24} fill={BODY} stroke={EDGE} strokeWidth={4} />
      <rect x={560} y={160} width={90} height={200} rx={8} fill={DARK} stroke={a} strokeWidth={4} opacity={0.6 + 0.4 * h} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={580} y={174 + i * 30} width={56} height={16} rx={4} fill={GOLD} />)}
      <g transform={`translate(${-150 * (1 - h)} 0)`}>
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-160 ${120 + i * 56} C 80 ${120 + i * 56} 120 ${186 + i * 30} 300 ${186 + i * 30}`} stroke={['#1B2436', '#E0B23C'][i % 2]} strokeWidth={22} fill="none" />)}
        <rect x={290} y={150} width={250} height={220} rx={14} fill="#26334D" stroke={EDGE} strokeWidth={4} /><rect x={350} y={128} width={120} height={26} rx={8} fill="#3A4863" />
        <rect x={536} y={170} width={70} height={180} rx={5} fill="#3A4863" />
      </g>
      {h > 0.6 && <circle cx={605} cy={260} r={150 * h} fill="none" stroke={a} strokeWidth={9} opacity={(1 - Math.min(1, h)) * 3} />}
    </>
  ),
  thermo: ({ a, f, h = 0 }) => {
    const l = 0.32 + 0.08 * Math.sin(f / 12) + 0.5 * h;
    const c = h > 0.3 ? '#FF4D42' : a;
    return (
      <>
        <path d="M390 70 A60 60 0 0 1 510 70 V318 A106 106 0 1 1 390 318Z" fill="#EAF1FB" stroke={DARK} strokeWidth={4} />
        <circle cx={450} cy={406} r={76} fill={c} style={{ filter: `drop-shadow(0 0 22px ${c})` }} /><rect x={424} y={90 + 270 * (1 - l)} width={52} height={270 * l + 40} rx={26} fill={c} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={530} y={84 + i * 38} width={i % 2 ? 34 : 62} height={8} rx={4} fill="#8FA2C4" />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M${200 + i * 62} ${430 - ((f * 3 + i * 40) % 110)} q26 -40 0 -80 q-26 -40 0 -80`} stroke={c} strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.25 + 0.6 * h} />)}
        {[0, 1, 2].map((i) => <path key={`r${i}`} d={`M${660 + i * 62} ${430 - ((f * 3 + i * 55) % 110)} q26 -40 0 -80 q-26 -40 0 -80`} stroke={c} strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.25 + 0.6 * h} />)}
      </>
    );
  },
  fan: ({ a, f, h = 0 }) => (
    <g transform={`translate(${h * Math.sin(f * 2.1) * 9} ${h * Math.cos(f * 2.7) * 9})`}>
      <rect x={200} y={10} width={500} height={500} rx={52} fill={BODY} stroke={EDGE} strokeWidth={4} />
      {[[238, 48], [662, 48], [238, 472], [662, 472]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={17} fill={DARK} stroke={EDGE} strokeWidth={3} />)}
      <Fan x={450} y={260} r={218} f={f} a={a} />
      {[0, 1, 2].map((i) => [-1, 1].map((s) => <path key={`${i}${s}`} d={`M${450 + s * (282 + i * 46)} ${190 - i * 26} Q${450 + s * (322 + i * 56)} 260 ${450 + s * (282 + i * 46)} ${330 + i * 26}`} stroke={a} strokeWidth={13} strokeLinecap="round" fill="none" opacity={h * Math.max(0.15, Math.sin(f / 2.4 - i))} />))}
    </g>
  ),
  power: ({ a, f, h = 0 }) => (
    <>
      <circle cx={450} cy={260} r={236} fill={BODY} stroke={EDGE} strokeWidth={5} /><circle cx={450} cy={260} r={192 - 10 * h} fill="#101828" stroke={a} strokeWidth={9} opacity={0.6 + 0.4 * h} style={{ filter: `drop-shadow(0 0 ${14 + 30 * h}px ${a})` }} />
      <g transform={`rotate(${h * 360} 450 260)`}><path d="M392 178 A100 100 0 1 0 508 178" stroke={a} strokeWidth={26} strokeLinecap="round" fill="none" /><path d="M450 134 V250" stroke={a} strokeWidth={26} strokeLinecap="round" /></g>
      <circle cx={450} cy={260} r={236 + ((f * 3) % 70)} fill="none" stroke={a} strokeWidth={5} opacity={0.4 * (1 - ((f * 3) % 70) / 70)} />
    </>
  ),
  taskmgr: ({ a, b, f, h = 0 }) => (
    <>
      <rect x={60} y={14} width={780} height={490} rx={24} fill={BODY} stroke={EDGE} strokeWidth={4} /><rect x={84} y={40} width={210} height={22} rx={8} fill="rgba(235,243,255,0.75)" />
      <rect x={84} y={86} width={150} height={394} rx={12} fill={DARK} />{[0, 1, 2, 3].map((i) => <rect key={i} x={100} y={106 + i * 74} width={118} height={56} rx={8} fill={i === 0 ? a : '#24324D'} opacity={i === 0 ? 0.9 : 1} />)}
      <rect x={256} y={86} width={560} height={394} rx={12} fill={DARK} />
      {[1, 2, 3, 4].map((i) => <path key={i} d={`M256 ${86 + i * 79} H816`} stroke="rgba(255,255,255,0.08)" strokeWidth={2} />)}
      {(() => {
        const y = (i: number) => 480 - (90 + 40 * Math.sin((i + f / 3) / 2.3) + 26 * Math.sin((i + f / 3) / 0.9)) * (1 + 1.35 * h * Math.min(1, i / 14)) - 20;
        const p = Array.from({ length: 29 }).map((_, i) => `L${256 + i * 20} ${y(i)}`).join(' ');
        return <><path d={`M256 480 ${p} L816 480Z`} fill={b} opacity={0.45} /><path d={`M256 ${y(0)} ${p}`} fill="none" stroke={a} strokeWidth={7} style={{ filter: `drop-shadow(0 0 10px ${a})` }} /></>;
      })()}
    </>
  ),
  toggle: ({ a, h = 0 }) => (
    <>
      <rect x={90} y={20} width={720} height={480} rx={36} fill={BODY} stroke={EDGE} strokeWidth={4} />
      {[70, 390].map((y, i) => <g key={y} opacity={0.5}><rect x={136} y={y + 12} width={[250, 300][i]} height={20} rx={10} fill="rgba(235,243,255,0.6)" /><rect x={660} y={y} width={100} height={48} rx={24} fill="#33435F" /><circle cx={685} cy={y + 24} r={18} fill="#8FA2C4" /></g>)}
      <rect x={114} y={150} width={672} height={210} rx={28} fill="rgba(255,255,255,0.06)" stroke={a} strokeOpacity={0.3 + 0.7 * h} strokeWidth={4} />
      <rect x={150} y={212} width={250} height={28} rx={14} fill="#F2F6FC" /><rect x={150} y={264} width={180} height={18} rx={9} fill="rgba(235,243,255,0.45)" />
      <rect x={494} y={186} width={262} height={138} rx={69} fill="#33435F" /><rect x={494} y={186} width={262} height={138} rx={69} fill={a} opacity={h} style={{ filter: `drop-shadow(0 0 24px ${a})` }} />
      <circle cx={563 + 124 * h} cy={255} r={57} fill="#FFFFFF" />
    </>
  ),
  lens: ({ a, b, f, h = 0, label }) => {
    const x = 330 + 190 * Math.sin(f / 26) * (1 - h) + 120 * h, y = 250 + 50 * Math.cos(f / 19) * (1 - h);
    return (
      <>
        <g opacity={0.75}><DRAW.gpu a={a} b={b} f={f} label={label} /></g>
        <clipPath id="hlens"><circle cx={x} cy={y} r={142} /></clipPath>
        <g clipPath="url(#hlens)"><rect width={900} height={520} fill={DARK} /><g transform={`translate(${x} ${y}) scale(1.7) translate(${-x} ${-y})`}><DRAW.gpu a={a} b={b} f={f} label={label} /></g></g>
        <path d={`M${x + 106} ${y + 106} l130 130`} stroke="#2B3954" strokeWidth={46} strokeLinecap="round" /><circle cx={x} cy={y} r={150} fill="none" stroke="#E8F0FF" strokeWidth={20} /><circle cx={x} cy={y} r={164} fill="none" stroke={a} strokeWidth={6} opacity={0.4 + 0.6 * h} />
      </>
    );
  },
  tag: ({ a, f, h = 0 }) => (
    <g transform={`rotate(${Math.sin(f / 13) * 4 * (1 - h)} 240 90)`}>
      <path d="M210 70 L330 20 H690 A30 30 0 0 1 720 50 V470 A30 30 0 0 1 690 500 H330 L210 450 A30 30 0 0 1 180 420 V100 A30 30 0 0 1 210 70Z" fill="#F7F9FD" stroke="#AEBBD0" strokeWidth={4} /><circle cx={250} cy={260} r={27} fill={DARK} stroke={a} strokeWidth={9} />
      <g transform={`translate(${490} 260) scale(${1 + 0.12 * h})`}><circle r={150} fill={a} /><path d="M46 -52 C24 -92 -58 -84 -54 -36 C-50 14 56 -8 56 42 C56 92 -34 96 -58 50 M0 -108 V108" fill="none" stroke="#FFFFFF" strokeWidth={24} strokeLinecap="round" /></g>
      <path d="M250 260 C120 200 60 120 20 -20" stroke={a} strokeWidth={9} fill="none" />
    </g>
  ),
  phone: ({ a, f }) => (
    <>
      <rect x={308} y={4} width={284} height={512} rx={48} fill={METAL} stroke={DARK} strokeWidth={3} /><rect x={320} y={16} width={260} height={488} rx={38} fill={DARK} />
      <rect x={410} y={30} width={80} height={22} rx={11} fill="#000" />
      <rect x={376} y={150} width={148} height={250} rx={26} fill="none" stroke="#E8F0FF" strokeWidth={8} /><rect x={420} y={128} width={60} height={20} rx={7} fill="#E8F0FF" />
      {(() => { const l = 0.22 + 0.7 * Math.abs(Math.sin(f / 40)); return <rect x={390} y={164 + 222 * (1 - l)} width={120} height={222 * l} rx={14} fill={a} style={{ filter: `drop-shadow(0 0 16px ${a})` }} />; })()}
    </>
  ),
};

const Defs: React.FC<{ b: string }> = ({ b }) => (
  <defs>
    <linearGradient id="hbody" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor="#3A4863" /><stop offset="0.45" stopColor="#1A2336" /><stop offset="1" stopColor="#0B101C" /></linearGradient>
    <linearGradient id="hmetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F2F6FC" /><stop offset="0.5" stopColor="#A9B6CA" /><stop offset="1" stopColor="#6F7D94" /></linearGradient>
    <linearGradient id="hblade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5A6B8A" /><stop offset="1" stopColor="#222D43" /></linearGradient>
    <linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1B46" /><stop offset="1" stopColor={b} /></linearGradient>
    <clipPath id="hihs"><path d="M296 84 H604 L626 106 V414 L604 436 H296 L274 414 V106Z" /></clipPath>
    <clipPath id="hscreen"><rect x={90} y={34} width={720} height={362} rx={8} /></clipPath>
  </defs>
);

const HERO_H = 520;
const WIDE = new Set<HeroKind>(['gpu', 'ram', 'ssd', 'keyboard', 'cable', 'lens', 'gamepad', 'plug']); // drawn lower than the box: they may grow without touching the headline
const NARROW = new Set<HeroKind>(['cpu', 'phone', 'mouse', 'tower']); // in a pair these keep their size; the wide ones shrink so both fit the frame
const NAMED = new Set<HeroKind>(['cpu', 'gamepad']); // drawn with the contender's name on them; the others get a name plate
/** `avail` = the room (px) between the bottom of the headline and the caption strip (measured by the scene shell). */
export const Hero: React.FC<{ kind: HeroKind; scene: MotionScene; avail: number; variant?: number; bad?: boolean; hook?: boolean }> = ({ kind, scene, avail, variant = 0, bad = false, hook = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, light } = useTheme();
  const { captionSpace } = useSceneCtx();
  const k = Math.min(1.08, avail / HERO_H);
  if (k < 0.42) return null;
  const pair = hook ? heroPair(scene.text) : null;
  const beat = Math.max(20, scene.beatCue != null ? Math.round(scene.beatCue * fps) : Math.round(scene.durationInFrames * 0.5));
  const hit = spring({ frame: frame - beat, fps, config: { damping: 11, stiffness: 190, mass: 0.7 } });
  const flash = interpolate(frame, [beat, beat + 2, beat + 16], [0, 1, 0], clamp);
  const glitch = bad ? interpolate(frame, [beat, beat + 1, beat + 12], [0, 1, 0], clamp) : 0;
  const jx = glitch * (random(`hx${frame}`) - 0.5) * 46;
  const a = light ? '#2F7BFF' : theme.accent;
  const b = light ? '#0A3FD1' : theme.accent2 ?? theme.accent;
  const glow = bad ? '#FF3B4E' : a;
  const after = interpolate(frame, [beat, beat + 8], [0, 1], { ...clamp, easing: EASE_OUT });
  const C = DRAW[kind];
  const cy = HEIGHT - SAFE_BOTTOM - captionSpace - 10 - avail / 2;
  const lit = bad ? `rgba(255,59,78,${0.55 * after})` : 'transparent';
  const obj = (label?: string, side = 0) => (
    <svg width={900} height={HERO_H} viewBox={`0 0 900 ${HERO_H}`} style={{ position: 'absolute', left: -450, top: -HERO_H / 2, overflow: 'visible', filter: `drop-shadow(0 34px 34px rgba(0,0,0,${light ? 0.28 : 0.6})) drop-shadow(0 0 26px ${bad ? lit : `${a}44`})` }}>
      <Defs b={b} />
      <C h={Math.min(1, hit)} a={bad && after > 0.5 ? '#FF3B4E' : a} b={b} f={bad ? Math.min(frame, beat) + Math.max(0, frame - beat) * 0.18 : frame + Math.max(0, frame - beat) * 0.8 + side * 9} label={label} />
    </svg>
  );
  const float = Math.sin(frame / 22) * 9;
  const enter = hook ? 1 : spring({ frame: frame - 3, fps, config: { damping: 15, stiffness: 130, mass: 0.8 } }); // the hook is there from frame 0; elsewhere the object flies in from alternate sides
  const side = variant % 2 ? -1 : 1;
  const close = !WIDE.has(kind) ? 0.86 : variant % 3 === 1 ? 1.14 : 1; // when an object comes back it is framed closer, then from the other side
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: WIDTH / 2 - 560, top: cy - 420, width: 1120, height: 840, background: `radial-gradient(ellipse at center, ${glow}${light ? '38' : '66'} 0%, transparent 62%)`, opacity: (0.5 + 0.5 * flash + 0.25 * after) * Math.min(1, enter) }} />
      <div style={{ position: 'absolute', left: WIDTH / 2, top: cy + float, perspective: 1400 }}>
        {pair ? (
          <>
            {pair.map((name, i) => {
              const s = i ? 1 : -1;
              return <div key={name} style={{ position: 'absolute', transform: `translateX(${s * (258 - 14 * hit)}px) scale(${NARROW.has(kind) ? Math.min(k, 1) * 0.84 : Math.min(k, 1) * 0.52}) rotateY(${-s * 16}deg) rotate(${s * (3 - 3 * hit)}deg)` }}>
                {obj(name, i)}
                {!NAMED.has(kind) && <div style={{ position: 'absolute', left: -400, width: 800, top: HERO_H / 2 + 6, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: fit(NARROW.has(kind) ? 64 : 100, name.length, 760, 0.62, 40), color: light ? '#0B0B0F' : '#FFFFFF' }}>{name}</div>}
              </div>;
            })}
            <div style={{ position: 'absolute', left: -66, top: -66, width: 132, height: 132, borderRadius: 66, background: light ? '#0B0B0F' : '#FFFFFF', color: light ? '#FFFFFF' : '#05070C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 54, transform: `scale(${0.8 + 0.35 * hit})`, boxShadow: `0 0 ${30 + 60 * flash}px ${a}` }}>VS</div>
          </>
        ) : (
          <div style={{ position: 'absolute', opacity: Math.min(1, enter * 1.5), transform: `translateX(${jx + (1 - enter) * 520 * side}px) scale(${k * close * (0.93 + (hook ? 0.13 : 0.1) * hit)}) rotateY(${side * (-13 + 21 * hit + Math.sin(frame / 30) * 4)}deg) rotateX(${7 - 4 * hit}deg) rotate(${-3 + (bad ? 7 : 3) * hit}deg)` }}>
            {glitch > 0.02 && [-1, 1].map((s) => <div key={s} style={{ position: 'absolute', transform: `translateX(${s * 26 * glitch}px)`, opacity: 0.5 * glitch, mixBlendMode: light ? 'multiply' : 'screen', filter: s < 0 ? 'sepia(1) saturate(9) hue-rotate(-50deg)' : 'sepia(1) saturate(9) hue-rotate(150deg)' }}>{obj()}</div>)}
            {obj()}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/** One object at rest, centred on its own origin, for the covers. `cut` is the id of a filter that cuts it out like a sticker (Cover.tsx). */
export const HeroArt: React.FC<{ kind: HeroKind; a: string; b: string; scale: number; light: boolean; label?: string; bad?: boolean; h?: number; cut?: string }> = ({ kind, a, b, scale, light, label, bad = false, h = 0, cut }) => {
  const C = DRAW[kind] ?? DRAW.tower;
  const shadow = `${cut ? `url(#${cut}) ` : ''}drop-shadow(0 40px 36px rgba(0,0,0,${light ? 0.35 : 0.65})) drop-shadow(0 0 34px ${bad ? 'rgba(255,45,61,0.8)' : `${a}88`})`;
  return (
    <svg width={900} height={HERO_H} viewBox={`0 0 900 ${HERO_H}`} style={{ position: 'absolute', left: -450, top: -HERO_H / 2, overflow: 'visible', transform: `scale(${scale})`, filter: shadow }}>
      <Defs b={b} />
      <C a={a} b={b} f={23} h={h} label={label} />
    </svg>
  );
};
