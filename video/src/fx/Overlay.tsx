import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {pop, tw, vis} from '../lib/anim';
import {Caption} from '../lib/timing';
import {C, FPS, SANS, STEP_COLOR, STEP_FILL} from '../theme';
import {Icon} from '../ui/Icon';

/* ----------------------------------------------------------------------------
 * Hintergrund: einfarbiges Blau mit leichtem, ruhendem Verlauf
 * --------------------------------------------------------------------------*/
export const Background: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(160deg, #0b1878 0%, #07106b 55%, #030059 100%)'}} />
);

/* ----------------------------------------------------------------------------
 * Untertitel (Karaoke-Stil, englische UI-Begriffe hervorgehoben)
 * --------------------------------------------------------------------------*/
const UI_TERMS = new Set(
  'New Project APIs Services Library Enable Credentials Create credentials Service account Account continue Continue Done Keys Add key JSON Admin access management users Viewer Property settings details ID'.split(' '),
);

export const Captions: React.FC<{captions: Caption[]; leadSec: number}> = ({captions, leadSec}) => {
  const f = useCurrentFrame();
  const t = f / FPS - leadSec;
  const cap = captions.find((c) => t >= c.start - 0.05 && t < c.end - 0.05);
  if (!cap) return null;
  const startF = Math.round((cap.start + leadSec) * FPS);
  const enter = tw(f, startF - 3, 10);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 26,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 200,
      }}
    >
      <div
        style={{
          background: 'rgba(6,10,22,.78)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,.10)',
          borderRadius: 18,
          padding: '12px 28px 14px',
          fontFamily: SANS,
          fontSize: 34,
          fontWeight: 500,
          letterSpacing: 0.2,
          maxWidth: 1600,
          textAlign: 'center',
          transform: `translateY(${(1 - enter) * 10}px)`,
          opacity: enter,
          boxShadow: '0 10px 30px rgba(0,0,0,.35)',
        }}
      >
        {cap.words.map((w, i) => {
          const spoken = t >= w.t - 0.02;
          const bare = w.text.replace(/[.,:;!?–]/g, '');
          const term = UI_TERMS.has(bare);
          return (
            <span
              key={i}
              style={{
                color: term ? C.sky : '#fff',
                opacity: spoken ? 1 : 0.38,
                transition: 'none',
              }}
            >
              {w.text}
              {i < cap.words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ----------------------------------------------------------------------------
 * Fortschrittsleiste 1–5 (oben)
 * --------------------------------------------------------------------------*/
export const STEP_LABELS = ['Data API aktivieren', 'Service Account', 'JSON-Schlüssel', 'In GA4 freigeben', 'Property-ID'];

export const ProgressBar: React.FC<{active: number; opacity: number; activeSince: number}> = ({active, opacity, activeSince}) => {
  const f = useCurrentFrame();
  if (opacity <= 0) return null;
  const grow = tw(f, activeSince, 24);
  // Feste, ganzzahlige Maße (keine textabhängige Breite, kein backdrop-filter):
  // so wird jede Ziffer in jedem Frame identisch gerastert – kein Flackern.
  const CIRCLE = 28;
  const PILL = 36; // Kreis + Innenabstand
  const GAP = 10;
  const LABEL = 172;
  const labelW = Math.round(LABEL * grow);
  const widths = STEP_LABELS.map((_, i) => (i + 1 === active ? PILL + labelW : PILL));
  const inner = widths.reduce((a, b) => a + b, 0) + GAP * (widths.length - 1);
  const total = inner + 12; // Außenabstand 6 px je Seite
  const left = Math.round((1920 - total) / 2);
  let x = 6;
  return (
    <div
      style={{
        position: 'absolute',
        top: 30,
        left,
        width: total,
        height: 48,
        borderRadius: 24,
        background: '#0f1b3d',
        border: '1px solid rgba(255,255,255,.10)',
        boxSizing: 'border-box',
        opacity,
        zIndex: 150,
        fontFamily: SANS,
      }}
    >
      {STEP_LABELS.map((label, i) => {
        const n = i + 1;
        const isActive = n === active;
        const done = n < active;
        const color = STEP_COLOR(n);
        const w = widths[i];
        const px = x;
        x += w + GAP;
        return (
          <div
            key={n}
            style={{
              position: 'absolute',
              left: px - 1,
              top: 5,
              width: w,
              height: 36,
              borderRadius: 18,
              background: isActive ? `${color}33` : 'transparent',
              border: isActive ? `1px solid ${color}88` : '1px solid transparent',
              boxSizing: 'border-box',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 3,
                top: 3,
                width: CIRCLE,
                height: CIRCLE,
                borderRadius: CIRCLE / 2,
                background: done || isActive ? STEP_FILL(n) : 'rgba(255,255,255,.10)',
                color: '#fff',
                fontSize: 15,
                fontWeight: 700,
                lineHeight: `${CIRCLE}px`,
                textAlign: 'center',
              }}
            >
              {done ? <Icon name="check" size={18} color="#fff" style={{margin: '5px auto 0'}} /> : n}
            </div>
            {isActive && (
              <div
                style={{
                  position: 'absolute',
                  left: CIRCLE + 13,
                  top: 0,
                  width: LABEL,
                  lineHeight: '34px',
                  color: '#fff',
                  fontSize: 17,
                  fontWeight: 500,
                  whiteSpace: 'nowrap',
                  opacity: grow,
                }}
              >
                {label}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

/* ----------------------------------------------------------------------------
 * Titelkarte zu Beginn jedes Schritts
 * --------------------------------------------------------------------------*/
export const StepTitle: React.FC<{n: number; title: string; tool: 'gcp' | 'ga'; from: number; to: number}> = ({n, title, tool, from, to}) => {
  const f = useCurrentFrame();
  if (f > to + 20) return null;
  const color = STEP_COLOR(n);
  const dark = tool === 'gcp' ? '#1e3a8a' : '#9a3412';
  const s = pop(f, from + 2, 13, 150);
  const txt = tw(f, from + 10, 30);
  const out = tw(f, to - 6, 22, 0, 1, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 1 - out,
        transform: `scale(${1 + out * 0.12})`,
        filter: `blur(${out * 14}px)`,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 56}}>
        <div
          style={{
            width: 220,
            height: 220,
            borderRadius: 52,
            background: `linear-gradient(145deg, ${STEP_FILL(n)} 0%, ${dark} 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: SANS,
            fontSize: 140,
            fontWeight: 700,
            color: '#fff',
            transform: `scale(${s}) rotate(${(1 - s) * -14}deg)`,
            boxShadow: `0 30px 80px ${color}66, inset 0 1px 0 rgba(255,255,255,.35)`,
          }}
        >
          {n}
        </div>
        <div style={{fontFamily: SANS, opacity: txt, transform: `translateX(${(1 - txt) * 60}px)`, filter: `blur(${(1 - txt) * 8}px)`}}>
          <div style={{display: 'flex', gap: 14, alignItems: 'center', marginBottom: 18}}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 18px',
                borderRadius: 999,
                background: `${color}26`,
                border: `1px solid ${color}88`,
                color: '#fff',
                fontSize: 24,
                fontWeight: 500,
              }}
            >
              <Icon name={tool === 'gcp' ? 'cloud' : 'bar_chart'} size={26} color={color} />
              {tool === 'gcp' ? 'Google Cloud Console' : 'Google Analytics'}
            </div>
            <div style={{color: C.slate, fontSize: 24}}>Schritt {n} von 5</div>
          </div>
          <div style={{color: '#fff', fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 1100, letterSpacing: -1}}>{title}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Ein-/Ausblenden einer ganzen Szene */
export const SceneFade: React.FC<{total: number; children: React.ReactNode}> = ({total, children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 10, total - 10, total], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

export const useVis = vis;
