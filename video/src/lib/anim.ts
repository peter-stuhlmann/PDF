import {Easing, interpolate, spring} from 'remotion';
import {FPS} from '../theme';

export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);

/** Tween von `from` nach `to` zwischen start und start+dur (geklemmt). */
export const tw = (f: number, start: number, dur: number, from = 0, to = 1, easing = OUT) =>
  interpolate(f, [start, start + Math.max(1, dur)], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

/** 0..1 Sichtbarkeit mit Ein-/Ausblendung. */
export const vis = (f: number, from: number, to = Infinity, fade = 10) => {
  const a = tw(f, from, fade);
  const b = to === Infinity ? 1 : 1 - tw(f, to - fade, fade, 0, 1, Easing.linear);
  return Math.max(0, Math.min(a, b));
};

export const pop = (f: number, start: number, damping = 14, stiffness = 170) =>
  spring({frame: f - start, fps: FPS, config: {damping, stiffness, mass: 0.8}});

export const typed = (text: string, f: number, start: number, cps = 24) =>
  text.slice(0, Math.max(0, Math.floor(((f - start) / FPS) * cps)));

export const typeEnd = (text: string, start: number, cps = 24) => start + Math.ceil((text.length / cps) * FPS);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const sec = (s: number) => Math.round(s * FPS);
