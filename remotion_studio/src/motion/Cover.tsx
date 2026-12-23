import React, { useLayoutEffect, useRef, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Anton';
import { HeroArt, HeroKind, heroPair, objectsFor } from './hero';
import { lookFor } from './looks';
import { MONO, SANS } from './fonts';
import { HEIGHT, MotionGraphicProps, WIDTH } from './types';
import { drawWorld, WorldState } from './worlds';

/**
 * The cover (thumbnail) of a video, designed as a poster and not taken from a frame: it is seen at about 120 px wide, for half a second, next to others.
 * The place is the world of the video's look (worlds.ts), caught at its best instant and brighter than in the video; in some of them the object sits IN the place (half under water, behind the skyline).
 * One idea: two short lines that fill the width (the second one, the tension, on a yellow marker block), one huge object that belongs to this topic only, cut out like a sticker, and one figure on a sticker.
 * Everything important sits between y = 250 and y = 1670: TikTok's profile grid crops a 9:16 cover to 3:4, and the bottom of a Short is covered by the app.
 */
const anton = loadFont('normal', { weights: ['400'], subsets: ['latin'] });
const YELLOW = '#FFD60A';
const INK = '#05070C';
const RED = '#FF2D3D';
const BLOCK_W = 960;

/** One line of type scaled until it fills the width (never taller than `max`). */
const FitLine: React.FC<{ text: string; width: number; max: number; color: string; ready: boolean; shadow?: string }> = ({ text, width, max, color, ready, shadow }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState(200);
  useLayoutEffect(() => {
    if (!ready || !ref.current) return;
    const w = (ref.current.offsetWidth / size) * 200;
    const next = Math.min(max, Math.floor((width / w) * 200));
    if (Math.abs(next - size) > 1) setSize(next);
  }, [ready, size, text, width, max]);
  return <span ref={ref} style={{ display: 'inline-block', whiteSpace: 'nowrap', fontFamily: anton.fontFamily, fontSize: size, lineHeight: 1.12, letterSpacing: 0, color, textShadow: shadow }}>{text.toUpperCase()}</span>;
};

/** "How much storage?" -> ["How much", "storage?"]: when a script brings no cover text, its headline is split and the end takes the marker. */
const splitHeadline = (text: string, accent?: string): [string, string] => {
  if (accent) return [text, accent];
  const w = text.trim().split(/\s+/);
  if (w.length < 2) return ['', text];
  const cut = Math.floor(w.length / 2);
  return [w.slice(0, cut).join(' '), w.slice(cut).join(' ')];
};

/** The instant of each world that makes the best poster. `zoom` and `dy` frame it round the object (its centre is y = 1150); `gain` is the extra light; `front` is the height from which the place passes in front of the object. */
interface Pose { t: number; px?: number; py?: number; hit?: number; hx?: number; hy?: number; zoom?: number; dy?: number; front?: number; gain?: number }
const POSES: Record<string, Pose> = {
  obsidian: { t: 6, px: 700, py: 1500, gain: 1.7 },
  ocean: { t: 6, zoom: 1.7, front: 1410, gain: 1.15 },
  indigo: { t: 6, zoom: 1.5, gain: 1.3 },
  cobalt: { t: 6, gain: 1.1 },
  glass: { t: 6, gain: 1.35 },
  paper: { t: 6 },
  ice: { t: 6, zoom: 1.2, gain: 1.45 },
  blueprint: { t: 3.6, zoom: 1.45, gain: 1.45 },
  neon: { t: 6.35, zoom: 1.12, gain: 1.6 },
  midnight: { t: 6, zoom: 1.15, front: 1400, gain: 1.5 },
  steel: { t: 6, gain: 1.6 },
  electric: { t: 6, px: 540, py: 1130, gain: 1.4 },
  frost: { t: 6, zoom: 1.3, dy: -235, gain: 1.5 },
  deepsea: { t: 20.4, zoom: 1.4, gain: 1.35 },
  studio: { t: 6 },
};

/** The world, still. With `from` only its lower part is painted, fading in from that height: laid over the object it puts the object into the place. */
const Place: React.FC<{ look: string; pose: Pose; from?: number }> = ({ look, pose, from }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const { zoom = 1, dy = 0, gain = 1, t, px, py, hit, hx, hy } = pose;
  useLayoutEffect(() => {
    const c = ref.current?.getContext('2d');
    const state: WorldState = { t, px, py, hit, hx, hy, n: 1, quiet: 0.3 };
    if (c) drawWorld(c, look, WIDTH * zoom, HEIGHT * zoom, state);
  }, [look, t, px, py, hit, hx, hy, zoom]);
  const mask = from ? `linear-gradient(180deg, transparent ${from}px, #000 ${from + 40}px)` : undefined;
  return (
    <div style={{ position: 'absolute', inset: 0, maskImage: mask, WebkitMaskImage: mask }}>
      <canvas ref={ref} width={WIDTH * zoom} height={HEIGHT * zoom} style={{ position: 'absolute', left: 0, top: 0, width: WIDTH, height: HEIGHT, filter: gain > 1 ? `brightness(${gain}) saturate(1.12)` : undefined, transform: `translateY(${dy}px) scale(${zoom})`, transformOrigin: '540px 1130px' }} />
    </div>
  );
};

export const Cover: React.FC<MotionGraphicProps> = ({ scenes, title, series, look: lookName, cover }) => {
  const [handle] = useState(() => delayRender('cover font'));
  const [ready, setReady] = useState(false);
  useLayoutEffect(() => {
    anton.waitUntilDone().then(() => {
      setReady(true);
      requestAnimationFrame(() => requestAnimationFrame(() => continueRender(handle)));
    });
  }, [handle]);
  const label = series ?? (/#\d/.test(scenes[0].kicker ?? '') ? scenes[0].kicker : undefined);
  const look = lookFor(lookName);
  const light = look.light;
  const [auto1, auto2] = splitHeadline(scenes[0].text, scenes[0].accentText);
  const top = cover?.text ?? auto1;
  const mark = cover?.mark ?? auto2;
  const found = objectsFor(scenes, title)[0];
  const kind = (cover?.object as HeroKind | undefined) ?? found?.kind ?? 'tower';
  const pair = cover?.pair && cover.pair.length === 2 ? (cover.pair as [string, string]) : cover ? null : heroPair(scenes[0].text);
  const pairKinds = (cover?.pairObjects ?? [kind, kind]) as HeroKind[];
  const bad = cover ? !!cover.bad : found?.bad ?? false;
  const accent = light ? '#1F5BFF' : look.accent;
  const deep = light ? '#0A3FD1' : look.accent2;
  const pose = POSES[look.name] ?? POSES.obsidian;
  const cy = 1130;
  const glow = bad ? RED : accent;
  return (
    <AbsoluteFill style={{ background: look.background, overflow: 'hidden' }}>
      <Place look={look.name} pose={pose} />
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <filter id="cut" x="-40%" y="-40%" width="180%" height="180%">
          <feComponentTransfer in="SourceAlpha" result="solid"><feFuncA type="linear" slope={12} /></feComponentTransfer>
          <feMorphology in="solid" operator="dilate" radius={8} result="fat" />
          <feFlood floodColor="#FFFFFF" />
          <feComposite in2="fat" operator="in" />
          <feComposite in2="solid" operator="out" />
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </svg>
      <div style={{ position: 'absolute', left: 0, top: cy - 640, width: 1080, height: 1280, background: `radial-gradient(ellipse at center, ${glow}${bad ? '99' : '77'} 0%, transparent 62%)` }} />
      {pair ? (
        <>
          {pair.map((name, i) => (
            <div key={name} style={{ position: 'absolute', left: i ? 600 : 480, top: i ? 1372 : 950, transform: `rotate(${i ? 4 : -4}deg)` }}>
              <HeroArt cut="cut" kind={pairKinds[i] ?? kind} a={accent} b={deep} scale={0.8} light={light} label={name} />
              <div style={{ position: 'absolute', left: i ? (name.length > 6 ? 110 : 150) : -420, top: i ? 70 : 20, padding: '0 26px', borderRadius: 16, background: INK, border: `5px solid ${i ? YELLOW : '#FFFFFF'}`, fontFamily: anton.fontFamily, fontSize: name.length > 6 ? 78 : 112, lineHeight: 1.25, color: i ? YELLOW : '#FFFFFF', whiteSpace: 'nowrap' }}>{name}</div>
            </div>
          ))}
          <div style={{ position: 'absolute', left: 800, top: 1070, width: 180, height: 180, borderRadius: 90, background: RED, border: '10px solid #FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: anton.fontFamily, fontSize: 92, color: '#FFFFFF', boxShadow: '0 18px 40px rgba(0,0,0,0.5)' }}>VS</div>
        </>
      ) : cover?.stack?.length ? (
        cover.stack.slice(0, 3).map((name, i, all) => (
          <div key={name} style={{ position: 'absolute', left: 540, top: cy + 20 + (i - (all.length - 1) / 2) * 270, transform: 'rotate(-7deg)' }}>
            <HeroArt cut="cut" kind={kind} a={accent} b={deep} scale={1.06} light={light} />
            <div style={{ position: 'absolute', left: -390, top: -72, padding: '0 28px', borderRadius: 18, background: i === all.length - 1 ? YELLOW : '#FFFFFF', border: `7px solid ${INK}`, fontFamily: anton.fontFamily, fontSize: 104, lineHeight: 1.25, color: INK, whiteSpace: 'nowrap' }}>{name}</div>
          </div>
        ))
      ) : (
        <div style={{ position: 'absolute', left: 540, top: cy + 20, transform: 'rotate(-7deg)' }}>
          <HeroArt cut="cut" kind={kind} a={bad ? RED : accent} b={deep} scale={['tower', 'phone', 'mouse', 'cpu', 'thermo', 'dust', 'fan', 'power', 'receipt', 'hdd'].includes(kind) ? 1.42 : 1.16} light={light} bad={bad} h={cover?.act ? 1 : 0} />
        </div>
      )}
      {pose.front && !pair && !cover?.stack?.length && <Place look={look.name} pose={pose} from={pose.front} />}
      <div style={{ position: 'absolute', left: 60, right: 60, top: 262, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        {top && <FitLine text={top} width={BLOCK_W} max={pair ? 230 : 300} color={light ? INK : '#FFFFFF'} ready={ready} shadow={light ? 'none' : '0 10px 0 rgba(0,0,0,0.35), 0 16px 50px rgba(0,0,0,0.6)'} />}
        {mark && (
          <div style={{ background: YELLOW, padding: '0 28px', transform: 'rotate(-2.5deg)', boxShadow: '0 16px 0 rgba(0,0,0,0.28), 0 22px 50px rgba(0,0,0,0.4)' }}>
            <FitLine text={mark} width={BLOCK_W - 76} max={pair ? 190 : 250} color={INK} ready={ready} />
          </div>
        )}
      </div>
      {cover?.badge && (
        <div style={{ position: 'absolute', right: 54, top: pair ? 1240 : 1395, transform: 'rotate(7deg)', background: bad ? RED : '#FFFFFF', color: bad ? '#FFFFFF' : INK, border: `8px solid ${bad ? '#FFFFFF' : INK}`, borderRadius: 26, padding: '2px 34px', fontFamily: anton.fontFamily, fontSize: cover.badge.length > 9 ? 88 : 122, lineHeight: 1.3, whiteSpace: 'nowrap', boxShadow: '0 18px 40px rgba(0,0,0,0.5)' }}>{cover.badge.toUpperCase()}</div>
      )}
      <div style={{ position: 'absolute', left: 60, top: 1592, display: 'flex', alignItems: 'center', gap: 16, padding: '12px 26px 12px 18px', borderRadius: 999, background: INK, color: '#FFFFFF', fontFamily: SANS, fontWeight: 900, fontSize: 32, letterSpacing: 1.5 }}>
        <svg width={38} height={38} viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke={YELLOW} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></svg>
        SILICON VERDICT
        {label && <span style={{ fontFamily: MONO, fontWeight: 500, fontSize: 28, color: YELLOW }}>{label.toUpperCase()}</span>}
      </div>
    </AbsoluteFill>
  );
};
