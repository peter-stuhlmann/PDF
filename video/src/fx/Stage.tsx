import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {INOUT, lerp, pop, tw, typed} from '../lib/anim';
import {BODY, C} from '../theme';
import {Icon} from '../ui/Icon';

// Browserfenster in Welt-Koordinaten (1920×1080)
export const BX = 200;
export const BY = 128;
export const BW = 1520;
export const BH = 862;
export const CHROME = 50;
export const VW = BW; // Viewport-Breite (Inhalts-Koordinaten)
export const VH = BH - CHROME; // 812

export type CamKey = {at: number; x: number; y: number; z: number; dur?: number};

/** Kamera auf einen Punkt im Browser-Inhalt richten (wird an die Fensterränder geklemmt). */
export const focus = (at: number, cx: number, cy: number, z: number, dur = 54): CamKey => {
  let x = BX + cx;
  let y = BY + CHROME + cy;
  const hw = 960 / z;
  const hh = 540 / z;
  const m = 28;
  if (2 * hw < BW + 2 * m) x = Math.min(Math.max(x, BX - m + hw), BX + BW + m - hw);
  if (2 * hh < BH + 2 * m) y = Math.min(Math.max(y, BY - m + hh), BY + BH + m - hh);
  return {at, x, y, z, dur};
};
export const wide = (at: number, dur = 54): CamKey => ({at, x: 960, y: 540, z: 1, dur});

export const camPose = (f: number, keys: CamKey[]) => {
  let p = {x: 960, y: 540, z: 1};
  for (const k of keys) {
    const t = tw(f, k.at, k.dur ?? 54, 0, 1, INOUT);
    if (t <= 0) continue;
    p = {x: lerp(p.x, k.x, t), y: lerp(p.y, k.y, t), z: lerp(p.z, k.z, t)};
  }
  return p;
};

export type Url = {text: string; typeAt?: number; cps?: number};

/** URL-Verlauf: jeweils ab `at` gültig; mit typeAt wird getippt. */
const currentUrl = (f: number, urls: Array<Url & {at: number}>) => {
  let u: (Url & {at: number}) | undefined;
  for (const x of urls) if (f >= x.at) u = x;
  if (!u) return {text: '', caret: false};
  if (u.typeAt !== undefined) {
    const t = typed(u.text, f, u.typeAt, u.cps ?? 30);
    const typing = t.length < u.text.length && f >= u.typeAt - 6;
    return {text: f < u.typeAt ? '' : t, caret: typing || (f < u.typeAt + 4)};
  }
  return {text: u.text, caret: false};
};

export const Stage: React.FC<{
  enter: number;
  exit: number;
  cam: CamKey[];
  urls: Array<Url & {at: number}>;
  download?: number;
  children: React.ReactNode;
}> = ({enter, exit, cam, urls, download, children}) => {
  const f = useCurrentFrame();
  const s = pop(f, enter, 18, 120);
  const out = tw(f, exit - 16, 16, 0, 1, Easing.in(Easing.cubic));
  const p = camPose(f, cam);
  const screenY = 540;
  const url = currentUrl(f, urls);
  const caretOn = url.caret && Math.floor(f / 16) % 2 === 0;

  if (f < enter - 2) return null;

  const dl = download !== undefined ? tw(f, download, 50, 0, 1, Easing.inOut(Easing.quad)) : 0;
  const dlShow = download !== undefined && f >= download - 10;
  const dlPop = download !== undefined ? pop(f, download - 10, 12) : 0;

  return (
    <AbsoluteFill style={{perspective: 2200, opacity: 1 - out}}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          transformOrigin: '0 0',
          transform: `translate(${960 - p.x * p.z}px, ${screenY - p.y * p.z}px) scale(${p.z})`,
          // Schrift beim Zoomen stufenlos skalieren statt auf Pixelgrößen einzurasten (verhindert Flimmern)
          textRendering: 'geometricPrecision',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: BX,
            top: BY,
            width: BW,
            height: BH,
            borderRadius: 16,
            overflow: 'hidden',
            background: '#fff',
            boxShadow: '0 50px 120px rgba(0,0,0,.55), 0 0 0 1px rgba(255,255,255,.08)',
            transformOrigin: '50% 100%',
            // 3D-Kippung nur während des Hereinfliegens; danach rein 2D (zuverlässiger Zuschnitt, kein Flackern)
            transform:
              s < 0.999
                ? `translateY(${(1 - s) * 160}px) rotateX(${(1 - s) * 16}deg) scale(${0.94 + 0.06 * s})`
                : out > 0
                  ? `translateY(${out * 30}px) scale(${1 - out * 0.03})`
                  : 'none',
            clipPath: 'inset(0 round 16px)',
            opacity: Math.min(1, s * 1.6),
          }}
        >
          {/* Browser-Leiste */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: BW,
              height: CHROME,
              background: '#e9ecf1',
              borderBottom: '1px solid #d5d9e0',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '0 18px',
              boxSizing: 'border-box',
            }}
          >
            <div style={{display: 'flex', gap: 8}}>
              {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
                <div key={c} style={{width: 13, height: 13, borderRadius: 7, background: c, opacity: 0.85}} />
              ))}
            </div>
            <div
              style={{
                marginLeft: 12,
                height: 34,
                width: 820,
                borderRadius: 17,
                background: '#fff',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '0 16px',
                boxSizing: 'border-box',
                fontFamily: BODY,
                fontSize: 17,
                color: C.gText,
              }}
            >
              <Icon name="lock" size={16} color={C.gText2} />
              <span>{url.text}</span>
              {caretOn && <span style={{width: 2, height: 20, background: C.gText, marginLeft: -8}} />}
            </div>
            <div style={{flex: 1}} />
            {dlShow && (
              <div
                style={{
                  position: 'relative',
                  width: 34,
                  height: 34,
                  transform: `scale(${dlPop})`,
                }}
              >
                <svg width={34} height={34} style={{position: 'absolute', inset: 0}}>
                  <circle cx={17} cy={17} r={14} stroke="#c7ccd4" strokeWidth={3} fill="none" />
                  <circle
                    cx={17}
                    cy={17}
                    r={14}
                    stroke={dl >= 1 ? C.gGreen : C.gBlue}
                    strokeWidth={3}
                    fill="none"
                    strokeDasharray={88}
                    strokeDashoffset={88 * (1 - dl)}
                    transform="rotate(-90 17 17)"
                    strokeLinecap="round"
                  />
                </svg>
                <div style={{position: 'absolute', left: 7, top: 7}}>
                  <Icon name={dl >= 1 ? 'check' : 'download'} size={20} color={dl >= 1 ? C.gGreen : C.gBlue} />
                </div>
              </div>
            )}
            <Icon name="more_vert" size={22} color={C.gText2} />
          </div>
          {/* Viewport */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: CHROME,
              width: VW,
              height: VH,
              overflow: 'hidden',
              clipPath: 'inset(0)',
              background: '#fff',
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Bildschirm-Wechsel innerhalb des Browsers (Überblendung). */
export const Screen: React.FC<{from: number; to?: number; children: React.ReactNode; fade?: number}> = ({
  from,
  to = Infinity,
  fade = 12,
  children,
}) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to + fade) return null;
  const a = tw(f, from, fade);
  const b = to === Infinity ? 0 : tw(f, to, fade);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: a * (1 - b), transform: `translateY(${(1 - a) * 10}px)`}}>
      {children}
    </div>
  );
};
