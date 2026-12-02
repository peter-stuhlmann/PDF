import React from 'react';
import {useCurrentFrame} from 'remotion';
import {measureText} from '@remotion/layout-utils';
import {BODY, C, SANS} from '../theme';
import {Icon} from './Icon';

/** Rechteck in Inhalts-Koordinaten (Browser-Viewport). */
export type Rect = {x: number; y: number; w: number; h: number};
export const center = (r: Rect) => ({x: r.x + r.w / 2, y: r.y + r.h / 2});

export const Abs: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({x, y, w, h, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>{children}</div>
);

/** Platzhalter für unwichtige UI-Teile. */
export const Ghost: React.FC<{x: number; y: number; w: number; h: number; r?: number; c?: string}> = ({
  x,
  y,
  w,
  h,
  r = 6,
  c = C.gGhost,
}) => <Abs x={x} y={y} w={w} h={h} style={{background: c, borderRadius: r}} />;

export const GhostLines: React.FC<{x: number; y: number; widths: number[]; gap?: number; h?: number; c?: string}> = ({
  x,
  y,
  widths,
  gap = 24,
  h = 11,
  c,
}) => (
  <>
    {widths.map((w, i) => (
      <Ghost key={i} x={x} y={y + i * gap} w={w} h={h} r={h / 2} c={c} />
    ))}
  </>
);

/** Text, vertikal zentriert auf y. */
export const T: React.FC<{
  x: number;
  y: number;
  size?: number;
  weight?: number;
  color?: string;
  font?: 'sans' | 'body' | string;
  align?: 'left' | 'center' | 'right';
  w?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({x, y, size = 17, weight = 400, color = C.gText, font = 'body', align = 'left', w, style, children}) => {
  const family = font === 'sans' ? SANS : font === 'body' ? BODY : font;
  const left = align === 'center' && w ? x - w / 2 : align === 'right' && w ? x - w : x;
  return (
    <div
      style={{
        position: 'absolute',
        left,
        top: y,
        width: w,
        transform: 'translateY(-50%)',
        fontFamily: family,
        fontSize: size,
        fontWeight: weight,
        color,
        lineHeight: 1.25,
        whiteSpace: 'nowrap',
        textAlign: align,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const textWidth = (text: string, size: number, weight = 400, font: 'sans' | 'body' = 'body') =>
  measureText({text, fontFamily: font === 'sans' ? SANS : BODY, fontSize: size, fontWeight: String(weight)}).width;

export const Btn: React.FC<{
  r: Rect;
  label: string;
  variant?: 'filled' | 'text' | 'outlined' | 'tonal';
  icon?: string;
  trailing?: string;
  pressed?: boolean;
  size?: number;
  radius?: number;
}> = ({r, label, variant = 'filled', icon, trailing, pressed, size = 17, radius}) => {
  const filled = variant === 'filled';
  const bg = filled ? (pressed ? C.gBlueDark : C.gBlue) : variant === 'tonal' ? C.gSelected : pressed ? '#e8f0fe' : 'transparent';
  const color = filled ? '#fff' : C.gBlue;
  return (
    <div
      style={{
        position: 'absolute',
        left: r.x,
        top: r.y,
        width: r.w,
        height: r.h,
        borderRadius: radius ?? r.h / 2,
        background: bg,
        border: variant === 'outlined' ? `1px solid ${C.gLine}` : 'none',
        boxShadow: filled ? (pressed ? '0 1px 2px rgba(0,0,0,.3)' : '0 1px 3px rgba(60,64,67,.3)') : 'none',
        color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        fontFamily: SANS,
        fontWeight: 500,
        fontSize: size,
        boxSizing: 'border-box',
        transform: pressed ? 'scale(0.97)' : undefined,
      }}
    >
      {icon && <Icon name={icon} size={size + 5} color={color} />}
      {label}
      {trailing && <Icon name={trailing} size={size + 5} color={color} style={{marginLeft: -4}} />}
    </div>
  );
};

/** Material „outlined text field“. */
export const Input: React.FC<{
  r: Rect;
  label: string;
  value?: string;
  focused?: boolean;
  caret?: boolean;
  helper?: React.ReactNode;
  trailing?: string;
  size?: number;
}> = ({r, label, value = '', focused, caret, helper, trailing, size = 17}) => {
  const f = useCurrentFrame();
  const floating = focused || value.length > 0;
  const showCaret = caret && Math.floor(f / 18) % 2 === 0;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: r.x,
          top: r.y,
          width: r.w,
          height: r.h,
          borderRadius: 6,
          border: focused ? `2px solid ${C.gBlue}` : `1px solid #80868b`,
          boxSizing: 'border-box',
          background: '#fff',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: r.x + 12,
          top: floating ? r.y : r.y + r.h / 2,
          transform: 'translateY(-50%)',
          padding: '0 4px',
          background: '#fff',
          fontFamily: BODY,
          fontSize: floating ? 13 : size,
          color: focused ? C.gBlue : C.gText2,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </div>
      <div
        style={{
          position: 'absolute',
          left: r.x + 16,
          top: r.y + r.h / 2,
          transform: 'translateY(-50%)',
          fontFamily: BODY,
          fontSize: size,
          color: C.gText,
          whiteSpace: 'nowrap',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {value}
        {showCaret && <span style={{display: 'inline-block', width: 2, height: size + 4, background: C.gBlue, marginLeft: 1}} />}
      </div>
      {trailing && (
        <div style={{position: 'absolute', left: r.x + r.w - 40, top: r.y + r.h / 2 - 12}}>
          <Icon name={trailing} color={C.gText2} />
        </div>
      )}
      {helper && (
        <div
          style={{
            position: 'absolute',
            left: r.x + 16,
            top: r.y + r.h + 6,
            fontFamily: BODY,
            fontSize: 14,
            color: C.gText2,
            whiteSpace: 'nowrap',
          }}
        >
          {helper}
        </div>
      )}
    </>
  );
};

export const Radio: React.FC<{x: number; y: number; on: boolean; size?: number}> = ({x, y, on, size = 24}) => (
  <Abs x={x - size / 2} y={y - size / 2}>
    <Icon name={on ? 'radio_on' : 'radio_off'} size={size} color={on ? C.gBlue : C.gText2} />
  </Abs>
);

export const Surface: React.FC<{r: Rect; radius?: number; elevation?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({
  r,
  radius = 8,
  elevation = 2,
  style,
  children,
}) => (
  <div
    style={{
      position: 'absolute',
      left: r.x,
      top: r.y,
      width: r.w,
      height: r.h,
      background: '#fff',
      borderRadius: radius,
      boxShadow:
        elevation >= 3
          ? '0 24px 48px rgba(32,33,36,.28), 0 4px 12px rgba(32,33,36,.18)'
          : '0 2px 6px 2px rgba(60,64,67,.15), 0 1px 2px rgba(60,64,67,.3)',
      overflow: 'hidden',
      ...style,
    }}
  >
    {children}
  </div>
);

export const Scrim: React.FC<{o: number}> = ({o}) =>
  o > 0 ? <Abs x={0} y={0} w={1520} h={812} style={{background: `rgba(32,33,36,${0.45 * o})`}} /> : null;

/** Kleine Bestätigungsblase („Copied“) */
export const Toast: React.FC<{x: number; y: number; o: number; label: string; dark?: boolean}> = ({x, y, o, label, dark = true}) =>
  o > 0 ? (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * o})`,
        opacity: o,
        background: dark ? '#303134' : '#fff',
        color: dark ? '#fff' : C.gText,
        borderRadius: 8,
        padding: '10px 16px',
        fontFamily: BODY,
        fontSize: 16,
        display: 'flex',
        gap: 8,
        alignItems: 'center',
        boxShadow: '0 4px 14px rgba(0,0,0,.3)',
        whiteSpace: 'nowrap',
      }}
    >
      <Icon name="check" size={18} color={dark ? '#81c995' : C.gGreen} />
      {label}
    </div>
  ) : null;

/** Seiten-Ladebalken oben im Viewport */
export const LoadBar: React.FC<{p: number}> = ({p}) =>
  p > 0 && p < 1 ? (
    <Abs x={0} y={0} w={1520 * p} h={4} style={{background: C.gBlue, zIndex: 50, boxShadow: `0 0 8px ${C.gBlue}`}} />
  ) : null;
