import React from 'react';
import { AbsoluteFill, interpolate, random, useCurrentFrame } from 'remotion';
import { EASE_OUT, clamp, useTheme } from './primitives';

/** Expanding ring + a short burst of speed lines the moment a scene lands: a visible beat on every cut. */
export const Impact: React.FC<{ seed: number }> = ({ seed }) => {
  const frame = useCurrentFrame();
  const { theme, light } = useTheme();
  if (frame > 34) return null;
  const p = interpolate(frame, [0, 30], [0, 1], { ...clamp, easing: EASE_OUT });
  const cy = 860;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 540 - p * 700, top: cy - p * 700, width: p * 1400, height: p * 1400, borderRadius: '50%', border: `${6 * (1 - p) + 1}px solid ${light ? '#0A1220' : theme.accent}`, opacity: (1 - p) * 0.7, boxShadow: light ? 'none' : `0 0 40px ${theme.accent}88, inset 0 0 40px ${theme.accent}44` }} />
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (i / 14) * Math.PI * 2 + random(`l${seed}${i}`) * 0.3;
        const r0 = 160 + p * 420;
        const r1 = r0 + 90 + random(`m${seed}${i}`) * 220 * (1 - p * 0.4);
        return <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(a) * r0, top: cy + Math.sin(a) * r0, width: r1 - r0, height: 4, transformOrigin: '0 50%', transform: `rotate(${a}rad)`, background: `linear-gradient(90deg, ${light ? '#0A1220' : theme.accent}, transparent)`, opacity: (1 - p) * 0.8 }} />;
      })}
    </AbsoluteFill>
  );
};
