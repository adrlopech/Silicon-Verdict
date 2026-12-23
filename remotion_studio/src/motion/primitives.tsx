import React, { createContext, useContext, useLayoutEffect, useRef } from 'react';
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MONO, SANS, SERIF } from './fonts';
import { LookCtx, useLook, useSceneCtx } from './looks';
import { RevealWord } from './reveal';
import { BRAND_BLUE, HEIGHT, MotionScene, MotionTheme, SAFE_BOTTOM, SAFE_TOP, WIDTH } from './types';
import { drawWorld } from './worlds';

export const ThemeCtx = createContext<{ theme: MotionTheme; light: boolean }>({ theme: { accent: '#00F0FF', background: '#05070C', text: '#FFF' }, light: false });
export const useTheme = () => useContext(ThemeCtx);
export { LookCtx };

/** Largest font size (<= size) at which `chars` characters still fit in `maxWidth` px (avg glyph width = factor * size). */
export const fit = (size: number, chars: number, maxWidth = 920, factor = 0.6, min = 40) => Math.max(min, Math.min(size, Math.floor(maxWidth / (Math.max(1, chars) * factor))));

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1); // expo-out style: fast start, long soft landing
export const EASE_IO = Easing.bezier(0.65, 0, 0.35, 1);
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** How far the world steps back behind a scene: not at all behind a headline with its object, half behind a headline alone (it sits lower) or a big figure, and well back behind
 *  what fills the frame (tables, lists, bars, code), so the data reads first. */
export const calmOf = (type: MotionScene['type'], hasObject: boolean): number => (type === 'flash' || type === 'footage' ? 0 : ['bigText', 'textWithAccent', 'card', 'rank', 'counter'].includes(type) ? (hasObject ? (type === 'counter' ? 0.4 : 0) : 0.75) : 1);

/** The background of the whole video: the living world of its look (worlds.ts), painted frame by frame on one canvas. Every scene cut is a blow the world answers to
 *  (a shock wave through the glass wall, a jump down the neon tunnel, a new layout of the poster). */
export const Background: React.FC<{ light: boolean; starts?: number[]; calms: number[]; captions: boolean }> = ({ light, starts = [0], calms, captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const look = useLook();
  const ref = useRef<HTMLCanvasElement>(null);
  let n = 0;
  while (n + 1 < starts.length && frame >= starts[n + 1]) n++;
  const calm = n ? interpolate(frame - starts[n], [0, 14], [calms[n - 1], calms[n]], clamp) : calms[0];
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d', { alpha: false });
    if (ctx) drawWorld(ctx, look.name, WIDTH, HEIGHT, { t: frame / fps + 4, n, hit: n ? (frame - starts[n]) / fps : 99, light, calm, captions });
  }, [frame, fps, look.name, light, n, starts, calm, captions]);
  return <canvas ref={ref} width={WIDTH} height={HEIGHT} style={{ position: 'absolute', left: 0, top: 0 }} />;
};

/** HUD of the video: label, timecode and a progress indicator, drawn in the look's style (mono line, story segments, corner brackets, ruler ticks). */
export const Hud: React.FC<{ index: number; total: number; label: string; series?: string; segments: { start: number; len: number }[] }> = ({ label, series, segments }) => {
  const frame = useCurrentFrame();
  const { theme, light } = useTheme();
  const look = useLook();
  // only what a viewer can use on a phone: the series and the topic, and the progress. No scene numbers, "FIG." labels or timecode (unreadable noise at phone size)
  const color = light ? 'rgba(10,18,32,0.6)' : 'rgba(255,255,255,0.6)';
  const row: React.CSSProperties = { position: 'absolute', top: SAFE_TOP + 10, fontFamily: MONO, fontSize: 32, letterSpacing: 2, color, textTransform: 'uppercase', whiteSpace: 'nowrap' };
  // the title strip stays on the whole video: the series in the accent colour, then the topic, so a viewer who scrolls in late still knows what this is
  const dup = !!series && label.toLowerCase().startsWith(series.toLowerCase().replace(/\s*#\d+$/, '').slice(0, 8));
  if (dup) series = undefined; // the topic already starts with the series name
  if (series) label = label.replace(new RegExp(`\\s*${series.replace(/\s*#\d+$/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'i'), '') || label; // "RTX 50 Tier List" after "TIER LIST #1" says it twice
  const room = Math.max(10, 30 - (series ? Math.min(series.length, 18) + 3 : 0));
  const topic = label.length > room ? label.slice(0, room - 1) + '…' : label;
  const strong = light ? '#0A1220' : '#FFFFFF';
  const name = (
    <span style={{ fontWeight: 700, color: strong }}>
      {series && <><span style={{ color: theme.accent }}>{series.length > 18 ? series.slice(0, 17) + '…' : series}</span><span style={{ opacity: 0.5 }}> · </span></>}
      {topic}
    </span>
  );
  const end = segments.length ? segments[segments.length - 1].start + segments[segments.length - 1].len : 1;
  const done = Math.min(1, frame / end);
  const track = light ? 'rgba(10,18,32,0.16)' : 'rgba(255,255,255,0.2)';
  if (look.hud === 'story') {
    return (
      <>
        <div style={{ position: 'absolute', left: 64, right: 64, top: SAFE_TOP + 8, display: 'flex', gap: 8 }}>
          {segments.map((seg, i) => (
            <div key={i} style={{ flex: seg.len, height: 7, borderRadius: 4, background: track, overflow: 'hidden' }}>
              <div style={{ width: `${Math.max(0, Math.min(1, (frame - seg.start) / seg.len)) * 100}%`, height: '100%', background: theme.accent, boxShadow: `0 0 12px ${theme.accent}99` }} />
            </div>
          ))}
        </div>
        <div style={{ ...row, left: 64, top: SAFE_TOP + 34 }}><span style={{ color: theme.accent }}>●</span> {name}</div>
      </>
    );
  }
  if (look.hud === 'brackets') {
    const arm = (pos: React.CSSProperties) => <div style={{ position: 'absolute', width: 54, height: 54, borderColor: theme.accent, borderStyle: 'solid', borderWidth: 0, opacity: 0.8, ...pos }} />;
    return (
      <>
        {arm({ left: 40, top: SAFE_TOP - 6, borderLeftWidth: 4, borderTopWidth: 4 })}
        {arm({ right: 40, top: SAFE_TOP - 6, borderRightWidth: 4, borderTopWidth: 4 })}
        {arm({ left: 40, bottom: 290, borderLeftWidth: 4, borderBottomWidth: 4 })}
        {arm({ right: 40, bottom: 290, borderRightWidth: 4, borderBottomWidth: 4 })}
        <div style={{ ...row, left: 96 }}>{name}</div>
        <div style={{ position: 'absolute', left: 96, right: 96, top: SAFE_TOP + 60, height: 3, background: track }}><div style={{ width: `${done * 100}%`, height: '100%', background: theme.accent }} /></div>
      </>
    );
  }
  if (look.hud === 'ticks') {
    return (
      <>
        <div style={{ ...row, left: 64 }}>{name}</div>
        <div style={{ position: 'absolute', left: 64, right: 64, top: SAFE_TOP + 58, height: 22, backgroundImage: `repeating-linear-gradient(90deg, ${color} 0 2px, transparent 2px 14px)`, maskImage: 'linear-gradient(180deg, #000 50%, transparent 50%)', WebkitMaskImage: 'linear-gradient(180deg, #000 50%, transparent 50%)' }} />
        <div style={{ position: 'absolute', left: 64 + done * 952 - 2, top: SAFE_TOP + 52, width: 4, height: 34, background: theme.accent, boxShadow: `0 0 12px ${theme.accent}` }} />
      </>
    );
  }
  return (
    <>
      <div style={{ ...row, left: 64 }}>
        <span style={{ color: theme.accent }}>●</span> {name}
      </div>
      <div style={{ position: 'absolute', left: 64, right: 64, top: SAFE_TOP + 56, height: 3, background: track }}><div style={{ width: `${done * 100}%`, height: '100%', background: theme.accent, boxShadow: `0 0 10px ${theme.accent}88` }} /></div>
    </>
  );
};

/** Content box that respects the Shorts/TikTok safe zones and centres its children. */
export const SafeBox: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 28 }) => {
  const look = useLook();
  const { captionSpace } = useSceneCtx(); // the caption strip takes room from the bottom of the scene when it is shown
  const left = look.align === 'left';
  return (
    <div data-safebox="1" style={{ position: 'absolute', left: 96, right: 96, top: SAFE_TOP + 130, bottom: SAFE_BOTTOM + captionSpace, display: 'flex', flexDirection: 'column', alignItems: left ? 'flex-start' : 'center', justifyContent: 'center', gap, textAlign: left ? 'left' : 'center' }}>
      {children}
    </div>
  );
};

export const Kicker: React.FC<{ text?: string; delay?: number }> = ({ text, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { theme, light } = useTheme();
  if (!text) return null;
  text = text.replace(/\*/g, '');
  const p = interpolate(frame - delay, [0, 18], [0, 1], { ...clamp, easing: EASE_OUT });
  return (
    <div style={{ maxWidth: 940, fontFamily: MONO, fontSize: fit(30, text.length, 920, 0.95, 20), letterSpacing: 9, textTransform: 'uppercase', color: light ? 'rgba(10,18,32,0.6)' : 'rgba(255,255,255,0.55)', opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>
      <span style={{ color: theme.accent }}>/ </span>
      {text}
    </div>
  );
};

/** Word-by-word reveal: each word rises, un-blurs and fades in with a soft spring (no linear or abrupt motion). */
export const Words: React.FC<{ text: string; size: number; delay?: number; stagger?: number; weight?: number; color?: string; upper?: boolean }> = ({ text, size, delay = 0, stagger = 4, weight = 900, color, upper: upperProp }) => {
  const look = useLook();
  const upper = upperProp ?? look.upper;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, light } = useTheme();
  const mode = useSceneCtx().reveal ?? 'pop';
  text = text.replace(/\*/g, '');
  const words = (upper ? text.toUpperCase() : text).split(/\s+/).filter(Boolean);
  const longest = Math.max(1, ...words.map((w) => w.length));
  size = fit(size * look.scale, longest, 900, upper ? 0.74 : 0.64, 36); // a long word must never overflow the 1080 px frame
  const lines = Math.ceil(words.join(' ').length / Math.max(6, Math.floor(900 / (size * 0.5))));
  if (lines > 3) size = Math.max(36, Math.floor(size * 0.82)); // very long lines shrink instead of growing taller than the safe area
  return (
    <div data-cursor="text" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: look.align === 'left' ? 'flex-start' : 'center', columnGap: size * 0.28, rowGap: size * 0.06, fontFamily: look.sans, fontWeight: weight, fontSize: size, lineHeight: 1.04, letterSpacing: -size * 0.025, color: color ?? (light ? '#0A1220' : theme.text), textShadow: light ? 'none' : '0 4px 26px rgba(0,0,0,0.55)' }}>
      {words.map((w, i) => {
        if (mode === 'slam') {
          // the hook: every word is already on screen at frame 0 (nothing to wait for while the viewer decides to swipe) and settles from slightly larger (5 %: more would make the words overlap on the very first frame, which is also the frame the loop comes back to)
          const raw = spring({ frame: frame - delay - i * 2, fps, config: { damping: 12, stiffness: 220, mass: 0.7 } });
          return (
            <span key={i} style={{ display: 'inline-block', transform: `scale(${1 + 0.05 * (1 - raw)})` }}>
              {w}
            </span>
          );
        }
        if (mode !== 'pop') {
          const char0 = words.slice(0, i).reduce((n, x) => n + x.length, 0);
          return <RevealWord key={i} word={w} mode={mode} index={i} delay={delay} stagger={stagger} size={size} accent={theme.accent} char0={char0} total={words.join('').length} />;
        }
        // bouncy pop: overshoots its size, tilts alternately and settles; the opacity/blur use the clamped value so nothing flickers
        const raw = spring({ frame: frame - delay - i * stagger, fps, config: { damping: 11, stiffness: 150, mass: 0.8 } });
        const s = Math.min(1, raw);
        return (
          <span key={i} style={{ display: 'inline-block', opacity: Math.min(1, s * 1.6), transform: `translateY(${(1 - raw) * size * 0.6}px) scale(${0.55 + 0.45 * raw}) rotate(${(1 - raw) * (i % 2 ? 7 : -7)}deg)`, filter: `blur(${(1 - s) * 12}px)` }}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** The accent word: italic serif, accent colour, soft glow, drawn in from below. */
export const Accent: React.FC<{ text?: string; size: number; delay?: number }> = ({ text, size, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, light } = useTheme();
  const look = useLook();
  const { scene, reveal } = useSceneCtx();
  if (!text) return null;
  text = text.replace(/\*/g, '');
  const cue = scene?.accentCue != null ? Math.round(scene.accentCue * fps) : null;
  const pulse = cue != null ? interpolate(frame, [cue, cue + 5, cue + 16], [0, 1, 0], clamp) : 0; // the accent phrase pops as the narrator says it
  size = fit(size * look.scale, text.length, 900, 0.5, 44);
  const raw = spring({ frame: frame - delay, fps, config: { damping: 10, stiffness: 130, mass: 0.9 } });
  const s = Math.min(1, raw);
  const ul = interpolate(frame, [delay + 16, delay + 32], [0, 1], { ...clamp, easing: EASE_OUT }); // the underline is drawn after the phrase lands
  if (look.marker) {
    // editorial highlighter: heavy upright ink, the marker stroke sweeps in behind it (again when the narrator says it)
    const sweep = cue != null ? interpolate(frame, [cue - 4, cue + 10], [0, 1], { ...clamp, easing: EASE_OUT }) : interpolate(frame, [delay + 8, delay + 22], [0, 1], { ...clamp, easing: EASE_OUT });
    const msize = fit(size * 0.92, text.length, 900, look.upper ? 0.72 : 0.6, 44);
    return (
      <div data-cursor="accent" style={{ maxWidth: 940, fontFamily: look.sans, fontWeight: 900, fontSize: msize, lineHeight: 1.08, letterSpacing: -msize * 0.03, textTransform: look.upper ? 'uppercase' : 'none', color: light ? '#0B0B0F' : theme.text, opacity: s, transformOrigin: look.align === 'left' ? '0% 50%' : '50% 50%', transform: `translateY(${(1 - raw) * msize * 0.3}px) scale(${1 + 0.06 * pulse})` }}>
        <span style={{ backgroundImage: `linear-gradient(${look.marker}, ${look.marker})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 62%', backgroundSize: `${sweep * 100}% 78%`, padding: '0 10px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{text}</span>
      </div>
    );
  }
  return (
    <div data-cursor="accent" style={{ maxWidth: 888, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, fontSize: size, lineHeight: 1.0, color: theme.accent, opacity: s, transformOrigin: look.align === 'left' ? '0% 50%' : '50% 50%', transform: `translateY(${(1 - raw) * size * 0.5}px) scale(${(0.6 + 0.4 * raw) * (1 + 0.14 * pulse)}) rotate(${(1 - raw) * -5}deg)`, filter: `blur(${(1 - s) * 10}px)`, textShadow: light ? 'none' : `0 0 ${size * (0.35 + pulse * 0.5)}px ${theme.accent}${pulse > 0.05 ? 'CC' : '66'}` }}>
      <span style={{ backgroundImage: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2 ?? theme.accent})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 100%', backgroundSize: `${ul * 100}% ${Math.max(3, Math.round(size * 0.04))}px`, paddingBottom: Math.round(size * 0.07), boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>
        {['type', 'scramble', 'drop', 'wave', 'mask'].includes(reveal ?? '') ? text.split(/\s+/).map((w, k, arr) => <React.Fragment key={k}><RevealWord word={w} mode={reveal!} index={k} delay={delay + 4} stagger={4} size={size} accent={theme.accent} char0={arr.slice(0, k).reduce((n, x) => n + x.length, 0)} total={text.replace(/\s+/g, '').length} />{k < arr.length - 1 ? ' ' : ''}</React.Fragment>) : text}
      </span>
    </div>
  );
};

/** Deterministic particles bursting from a point (used by the outro). */
export const Burst: React.FC<{ delay: number; color: string; count?: number; cy: number }> = ({ delay, color, count = 46, cy }) => {
  const frame = useCurrentFrame() - delay;
  if (frame < 0) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {Array.from({ length: count }).map((_, i) => {
        const angle = random(`a${i}`) * Math.PI * 2;
        const speed = 160 + random(`s${i}`) * 520;
        const t = interpolate(frame, [0, 60], [0, 1], { ...clamp, easing: EASE_OUT });
        const x = 540 + Math.cos(angle) * speed * t;
        const y = cy + Math.sin(angle) * speed * t + t * t * 60;
        const op = interpolate(frame, [0, 6, 55], [0, 1, 0], clamp);
        const size = 4 + random(`z${i}`) * 9;
        const c = i % 3 === 0 ? BRAND_BLUE : color;
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: '50%', background: c, opacity: op, boxShadow: `0 0 ${size * 2}px ${c}` }} />;
      })}
    </AbsoluteFill>
  );
};
