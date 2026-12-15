import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MONO, SANS } from './fonts';
import { useLook } from './looks';
import { Accent, EASE_OUT, SafeBox, Words, clamp, fit, useTheme } from './primitives';
import { glass } from './polish';
import { BRAND_BLUE, MotionScene } from './types';

type P = { scene: MotionScene };

const ink = (light: boolean, text: string) => (light ? '#0B0B0F' : text);
const fmt = (v: number) => (Math.abs(v) >= 100 || Number.isInteger(v) ? Math.round(v).toLocaleString('en-US') : v.toFixed(1));

/* ───────────── SOURCE: who backs the claim (the authority card of explainer videos) ───────────── */

/** "Who · where" from the kicker ("Microsoft · Windows docs", "NVIDIA | spec sheet"). */
export const splitSource = (kicker?: string): [string, string] => {
  const parts = (kicker ?? '').split(/\s*[·|]\s*|\s+-\s+/).filter(Boolean);
  return [parts[0] ?? 'Source', parts.slice(1).join(' · ')];
};

const initials = (name: string) =>
  name
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || 'S';

/** A source card: the organisation (badge with its initials, name, document) and what it documents, paraphrased, with the key phrase highlighted as the narrator says it.
 *  It never shows quotation marks: the text is what the source documents, not someone's words. */
export const Source: React.FC<P> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, light } = useTheme();
  const [who, where] = splitSource(scene.kicker);
  const card = spring({ frame: frame - 2, fps, config: { damping: 15, stiffness: 140, mass: 0.8 } });
  const head = interpolate(frame, [8, 24], [0, 1], { ...clamp, easing: EASE_OUT });
  const tick = interpolate(frame, [26, 36], [0, 1], { ...clamp, easing: EASE_OUT });
  const color = ink(light, theme.text);
  return (
    <SafeBox gap={30}>
      <div style={{ position: 'relative', width: 940, padding: '44px 48px 52px', ...glass(theme.accent, light, 34), ...(light ? { background: '#FFFFFF', border: '2px solid rgba(11,11,15,0.12)', boxShadow: '0 24px 60px rgba(10,18,32,0.14)' } : {}), opacity: Math.min(1, card * 1.4), transform: `translateY(${(1 - card) * 80}px) rotate(${(1 - card) * -2}deg)` }}>
        <div style={{ position: 'absolute', right: 34, top: 30, display: 'flex', alignItems: 'center', gap: 10, padding: '8px 18px', borderRadius: 999, border: `2px solid ${theme.accent}`, fontFamily: MONO, fontSize: 26, letterSpacing: 3, color: theme.accent, opacity: tick, transform: `scale(${0.7 + 0.3 * tick})` }}>
          <svg width={26} height={26} viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke={theme.accent} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" /></svg>
          SOURCE
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, opacity: head, transform: `translateX(${(1 - head) * -30}px)`, marginBottom: 34, paddingRight: 190 }}>
          <div style={{ width: 104, height: 104, borderRadius: 52, flex: '0 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', background: theme.accent, color: '#FFFFFF', fontFamily: SANS, fontWeight: 900, fontSize: 44, letterSpacing: -1 }}>{initials(who)}</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: fit(50, who.length, 560, 0.6, 30), letterSpacing: -1, color, lineHeight: 1.05 }}>{who}</div>
            {where && <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: fit(34, where.length, 560, 0.55, 24), color: light ? 'rgba(11,11,15,0.55)' : 'rgba(255,255,255,0.6)', marginTop: 6 }}>{where}</div>}
          </div>
        </div>
        <Words text={scene.text} size={78} delay={10} upper={false} />
        <div style={{ height: 18 }} />
        <Accent text={scene.accentText} size={84} delay={18} />
      </div>
    </SafeBox>
  );
};

/* ───────────── SAVE BADGE: "Screenshot this" over a checklist ───────────── */

/** A viewfinder badge that pops over the video's checklist: it asks the viewer to keep the list, which drives saves and replays. */
export const SaveBadge: React.FC<{ delay?: number }> = ({ delay = 22 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, light } = useTheme();
  const f = frame - delay;
  if (f < -1) return <div style={{ height: 92 }} />;
  const pop = spring({ frame: f, fps, config: { damping: 10, stiffness: 200, mass: 0.6 } });
  const shutter = interpolate(f, [0, 3, 9], [0, 1, 0], clamp);
  const bg = light ? '#0B0B0F' : '#FFFFFF';
  const fg = light ? '#FFFFFF' : '#05070C';
  const arm = (pos: React.CSSProperties) => <div style={{ position: 'absolute', width: 22, height: 22, borderColor: light ? '#0B0B0F' : '#FFFFFF', borderStyle: 'solid', borderWidth: 0, ...pos }} />;
  return (
    <div style={{ position: 'relative', alignSelf: 'flex-start', padding: 12, transform: `scale(${0.6 + 0.4 * Math.min(1.08, pop)}) rotate(${(1 - Math.min(1, pop)) * -6}deg)`, transformOrigin: '0% 50%', opacity: Math.min(1, pop * 1.5) }}>
      {arm({ left: 0, top: 0, borderLeftWidth: 4, borderTopWidth: 4 })}
      {arm({ right: 0, top: 0, borderRightWidth: 4, borderTopWidth: 4 })}
      {arm({ left: 0, bottom: 0, borderLeftWidth: 4, borderBottomWidth: 4 })}
      {arm({ right: 0, bottom: 0, borderRightWidth: 4, borderBottomWidth: 4 })}
      <div style={{ position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 16, padding: '12px 26px', borderRadius: 12, background: bg, color: fg, fontFamily: SANS, fontWeight: 900, fontSize: 38, letterSpacing: 1, textTransform: 'uppercase' }}>
        <svg width={40} height={40} viewBox="0 0 24 24">
          <path d="M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" fill="none" stroke={theme.accent} strokeWidth={2} strokeLinejoin="round" />
          <circle cx={12} cy={13.2} r={3.6} fill="none" stroke={theme.accent} strokeWidth={2} />
        </svg>
        Screenshot this
        <div style={{ position: 'absolute', inset: 0, background: '#FFFFFF', opacity: shutter * 0.9 }} />
      </div>
    </div>
  );
};

/* ───────────── BALANCE: a seesaw that tips toward what weighs more ───────────── */

/** split with demo = balance: two pans on a beam; the beam tips toward the side that matters more (the winner, else the bigger figure). */
export const Balance: React.FC<P> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, light } = useTheme();
  const look = useLook();
  const a = Math.max(0, scene.leftValue ?? 0);
  const b = Math.max(0, scene.rightValue ?? 0);
  const heavy = scene.winner === 'left' || scene.winner === 'right' ? scene.winner : a === b ? 'none' : a > b ? 'left' : 'right';
  const tip = spring({ frame: frame - 26, fps, config: { damping: 9, stiffness: 70, mass: 1.1 } });
  const ratio = Math.max(a, b) ? Math.abs(a - b) / Math.max(a, b) : 0;
  const maxDeg = heavy === 'none' ? 0 : 7 + 7 * Math.min(1, ratio);
  const deg = (heavy === 'right' ? 1 : heavy === 'left' ? -1 : 0) * maxDeg * tip;
  const W = 940;
  const cx = W / 2;
  const cy = 150;
  const L = 600; // the pans (340 px wide) hang from the ends and stay inside the 940 px box
  const rad = (deg * Math.PI) / 180;
  const ends = [-1, 1].map((k) => ({ x: cx + (k * L) / 2 * Math.cos(rad), y: cy + (k * L) / 2 * Math.sin(rad) }));
  const enter = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: EASE_OUT });
  const count = interpolate(frame, [8, 40], [0, 1], { ...clamp, easing: EASE_OUT });
  const beam = light ? '#0B0B0F' : '#FFFFFF';
  const colors = [theme.accent, theme.accent2 ?? BRAND_BLUE];
  const pan = (k: 0 | 1, label: string | undefined, v: number) => {
    const e = ends[k];
    const win = heavy === (k ? 'right' : 'left');
    const color = colors[k];
    return (
      <div key={k} style={{ position: 'absolute', left: e.x - 170, top: e.y + 70, width: 340, padding: '22px 20px 26px', borderRadius: 24, textAlign: 'center', ...glass(color, light, 24), ...(light ? { background: '#FFFFFF', border: `3px solid ${win ? color : 'rgba(11,11,15,0.14)'}`, boxShadow: '0 18px 40px rgba(10,18,32,0.12)' } : { border: `2px solid ${color}${win ? 'EE' : '55'}` }) }}>
        <div style={{ display: 'inline-block', padding: '4px 18px', borderRadius: 999, background: color, color: '#FFFFFF', fontFamily: SANS, fontWeight: 900, fontSize: fit(34, (label ?? '').length, 290, 0.62, 20), textTransform: 'uppercase', letterSpacing: 1 }}>{label}</div>
        <div style={{ marginTop: 12, fontFamily: look.sans, fontWeight: 900, fontSize: fit(80, fmt(v).length + (scene.unit ?? '').length * 0.5, 300, 0.6, 40), letterSpacing: -2, color: ink(light, theme.text), lineHeight: 1 }}>
          {fmt(v * count)}
          {scene.unit && <span style={{ fontSize: 32, color, marginLeft: 6, letterSpacing: 0 }}>{scene.unit}</span>}
        </div>
      </div>
    );
  };
  return (
    <SafeBox gap={24}>
      <Words text={scene.text} size={70} />
      <div style={{ position: 'relative', width: W, height: 560, opacity: enter, transform: `translateY(${(1 - enter) * 40}px)` }}>
        <svg width={W} height={560} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
          {ends.map((e, k) => (
            <g key={k}>
              <line x1={e.x} y1={e.y} x2={e.x - 120} y2={e.y + 72} stroke={beam} strokeWidth={3} opacity={0.5} />
              <line x1={e.x} y1={e.y} x2={e.x + 120} y2={e.y + 72} stroke={beam} strokeWidth={3} opacity={0.5} />
            </g>
          ))}
          <line x1={ends[0].x} y1={ends[0].y} x2={ends[1].x} y2={ends[1].y} stroke={beam} strokeWidth={18} strokeLinecap="round" />
          <path d={`M ${cx} ${cy} L ${cx - 90} ${cy + 330} L ${cx + 90} ${cy + 330} Z`} fill={beam} />
          <circle cx={cx} cy={cy} r={16} fill={theme.accent} />
        </svg>
        {pan(0, scene.left, a)}
        {pan(1, scene.right, b)}
      </div>
      <Accent text={scene.accentText} size={72} delay={34} />
    </SafeBox>
  );
};
