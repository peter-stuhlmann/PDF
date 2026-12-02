import React from 'react';
import {Audio, Easing, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {INOUT, lerp, pop, tw, vis} from '../lib/anim';
import {C, SANS} from '../theme';
import {textWidth} from '../ui/kit';

/* ----------------------------------------------------------------------------
 * Cursor
 * --------------------------------------------------------------------------*/

/** Aktion: Cursor fährt nach (x,y); bei click wird bei `at` geklickt. */
export type Act = {at: number; x: number; y: number; click?: boolean; dur?: number};

const cursorPath = (acts: Act[], start: {x: number; y: number}) => {
  const segs: Array<{begin: number; dur: number; from: {x: number; y: number}; to: {x: number; y: number}}> = [];
  let prev = start;
  let prevAt = -Infinity;
  for (const a of acts) {
    const arrive = a.click === false ? a.at : a.at - 5;
    const dur = a.dur ?? Math.max(8, Math.min(44, arrive - prevAt - 3));
    segs.push({begin: arrive - dur, dur, from: prev, to: {x: a.x, y: a.y}});
    prev = {x: a.x, y: a.y};
    prevAt = a.at;
  }
  return segs;
};

export const Cursor: React.FC<{acts: Act[]; start?: {x: number; y: number}; from?: number; to?: number; sound?: boolean}> = ({
  acts,
  start = {x: 1150, y: 640},
  from = 0,
  to = Infinity,
  sound = true,
}) => {
  const f = useCurrentFrame();
  const o = vis(f, from, to, 12);
  let p = start;
  for (const s of cursorPath(acts, start)) {
    const t = tw(f, s.begin, s.dur, 0, 1, INOUT);
    if (t <= 0) continue;
    const dx = s.to.x - s.from.x;
    const dy = s.to.y - s.from.y;
    const arc = Math.sin(Math.PI * t) * 0.12;
    p = {x: lerp(s.from.x, s.to.x, t) - dy * arc, y: lerp(s.from.y, s.to.y, t) + dx * arc};
  }
  const clicks = acts.filter((a) => a.click !== false);
  let press = 0;
  for (const c of clicks) {
    if (f >= c.at - 2 && f < c.at + 10) press = Math.max(press, Math.sin(((f - c.at + 2) / 12) * Math.PI));
  }
  return (
    <>
      {clicks.map((c, i) => {
        const t = (f - c.at) / 26;
        if (t < 0 || t > 1) return null;
        const e = Easing.out(Easing.cubic)(t);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: c.x - 34,
              top: c.y - 34,
              width: 68,
              height: 68,
              borderRadius: 34,
              border: `3px solid ${C.blue}`,
              background: 'rgba(59,130,246,.18)',
              transform: `scale(${0.2 + e * 0.9})`,
              opacity: (1 - t) * o,
              zIndex: 90,
            }}
          />
        );
      })}
      {sound &&
        clicks.map((c, i) =>
          c.at >= from ? (
            <Sequence key={`s${i}`} from={c.at - 1} durationInFrames={20} layout="none">
              <Audio src={staticFile('sfx/click.wav')} volume={0.5} />
            </Sequence>
          ) : null,
        )}
      <svg
        width={40}
        height={44}
        viewBox="0 0 40 44"
        style={{
          position: 'absolute',
          left: p.x - 3,
          top: p.y - 3,
          opacity: o,
          transform: `scale(${1 - press * 0.16})`,
          transformOrigin: '3px 3px',
          filter: 'drop-shadow(0 4px 6px rgba(0,0,0,.35))',
          zIndex: 100,
        }}
      >
        <path d="M3 3 L3 33 L11 25.5 L16.5 37.5 L22 35 L16.6 23.4 L27.5 23.4 Z" fill="#fff" stroke="#111" strokeWidth={2} strokeLinejoin="round" />
      </svg>
    </>
  );
};

/* ----------------------------------------------------------------------------
 * Spotlight: dunkelt alles außer dem Ziel ab und legt einen Leuchtrahmen darum
 * --------------------------------------------------------------------------*/

export type Spot = {x: number; y: number; w: number; h: number; from: number; to: number; r?: number; color?: string; dim?: boolean};

export const Spotlights: React.FC<{items: Spot[]}> = ({items}) => {
  const f = useCurrentFrame();
  return (
    <>
      {items.map((s, i) => {
        const o = vis(f, s.from, s.to, 12);
        if (o <= 0) return null;
        const pad = 8;
        const color = s.color ?? C.blue;
        const pulse = 1 + 0.012 * Math.sin((f - s.from) / 7);
        const r = s.r ?? 12;
        return (
          <React.Fragment key={i}>
            <div
              style={{
                position: 'absolute',
                left: s.x - pad,
                top: s.y - pad,
                width: s.w + pad * 2,
                height: s.h + pad * 2,
                borderRadius: r,
                boxShadow: s.dim === false ? 'none' : `0 0 0 4000px rgba(10,16,32,${0.42 * o})`,
                zIndex: 60,
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: s.x - pad,
                top: s.y - pad,
                width: s.w + pad * 2,
                height: s.h + pad * 2,
                borderRadius: r,
                border: `3px solid ${color}`,
                boxShadow: `0 0 0 5px ${color}40, 0 0 0 11px ${color}1a`,
                opacity: o,
                transform: `scale(${(0.92 + 0.08 * tw(f, s.from, 14)) * pulse})`,
                zIndex: 61,
              }}
            />
          </React.Fragment>
        );
      })}
    </>
  );
};

/* ----------------------------------------------------------------------------
 * Callout: Begriff (englisch, wie im UI) + kurze deutsche Erklärung
 * --------------------------------------------------------------------------*/

export type CalloutSpec = {
  x: number;
  y: number;
  side: 'right' | 'left' | 'top' | 'bottom';
  title: string;
  from: number;
  to: number;
  color?: string;
  scale?: number;
};

export const Callouts: React.FC<{items: CalloutSpec[]}> = ({items}) => {
  const f = useCurrentFrame();
  return (
    <>
      {items.map((c, i) => {
        const o = vis(f, c.from, c.to, 10);
        if (o <= 0) return null;
        // Einblenden per Feder, danach exakt stillstehend (keine Restschwingung → kein Flackern)
        const s = f - c.from > 45 ? 1 : pop(f, c.from, 12, 190);
        const color = c.color ?? C.blue;
        const gap = 26;
        // feste, ganzzahlige Maße → keine halben Pixel durch -50%/-100%-Verschiebungen
        const H = 52;
        const W = Math.ceil(textWidth(c.title, 23, 700, 'sans')) + 30 + 24;
        const tr = {
          right: `translate(${gap}px, ${-H / 2}px)`,
          left: `translate(${-W - gap}px, ${-H / 2}px)`,
          top: `translate(${-Math.round(W / 2)}px, ${-H - gap}px)`,
          bottom: `translate(${-Math.round(W / 2)}px, ${gap}px)`,
        }[c.side];
        const origin = {right: '0% 50%', left: '100% 50%', top: '50% 100%', bottom: '50% 0%'}[c.side];
        // seitliche Callouts nicht über den Viewport-Rand hinausragen lassen; der Pfeil wird zum
        // Element hin versetzt, bleibt aber immer innerhalb der Box-Kante (max. ±12 px).
        const side = c.side === 'left' || c.side === 'right';
        const y = side ? Math.min(Math.max(c.y, 38), 812 - 38) : c.y;
        const dy = Math.max(-12, Math.min(12, c.y - y));
        const arrow: React.CSSProperties = {
          right: {left: -9, top: H / 2 - 9 + dy},
          left: {right: -9, top: H / 2 - 9 + dy},
          top: {bottom: -9, left: Math.round(W / 2) - 9},
          bottom: {top: -9, left: Math.round(W / 2) - 9},
        }[c.side];
        return (
          <div key={i} style={{position: 'absolute', left: Math.round(c.x), top: Math.round(y), zIndex: 80}}>
            <div style={{transform: tr}}>
              <div
                style={{
                  position: 'relative',
                  width: W,
                  height: H,
                  boxSizing: 'border-box',
                  transform: s === 1 && (c.scale ?? 1) === 1 ? 'none' : `scale(${(0.6 + 0.4 * s) * (c.scale ?? 1)})`,
                  transformOrigin: origin,
                  opacity: o,
                  background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                  border: '1px solid rgba(255,255,255,.14)',
                  borderRadius: 14,
                  padding: '0 24px 0 30px',
                  display: 'flex',
                  alignItems: 'center',
                  boxShadow: `0 18px 40px rgba(2,6,23,.45), 0 0 0 1px ${color}55`,
                  fontFamily: SANS,
                  whiteSpace: 'nowrap',
                }}
              >
                <div style={{position: 'absolute', width: 18, height: 18, background: '#121b2e', transform: 'rotate(45deg)', ...arrow}} />
                <div style={{position: 'absolute', left: 14, top: 15, bottom: 15, width: 4, borderRadius: 2, background: color}} />
                <div style={{position: 'relative', fontSize: 23, lineHeight: '28px', fontWeight: 700, color: '#fff'}}>{c.title}</div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};
