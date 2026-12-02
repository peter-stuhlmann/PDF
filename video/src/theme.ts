import {loadFont as loadGoogleSans} from '@remotion/google-fonts/GoogleSans';
import {loadFont as loadRoboto} from '@remotion/google-fonts/Roboto';
import {loadFont as loadMono} from '@remotion/google-fonts/RobotoMono';

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const SANS = loadGoogleSans('normal', {weights: ['400', '500', '700'], subsets: ['latin', 'latin-ext']}).fontFamily;
export const BODY = loadRoboto('normal', {weights: ['400', '500'], subsets: ['latin', 'latin-ext']}).fontFamily;
export const MONO = loadMono('normal', {weights: ['400', '500'], subsets: ['latin']}).fontFamily;

/** Farben: Rahmen (Merkblatt-Look) + Google-UI */
export const C = {
  navy: '#070d1c',
  navy2: '#0f172a',
  indigo: '#1e3a8a',
  blue: '#3b82f6',
  green: '#10b981',
  amber: '#f59e0b',
  red: '#ef4444',
  sky: '#bfdbfe', // auf Blau ≥ 4,5:1 (WCAG AA)
  ga: '#f97316', // Google-Analytics-Schritte (wie im Merkblatt)
  slate: '#cbd5e1', // auf Blau/Karten ≥ 4,5:1 (WCAG AA)
  // Google UI
  gBlue: '#1a73e8',
  gBlueDark: '#1557b0',
  gText: '#202124',
  gText2: '#5f6368',
  gLine: '#dadce0',
  gGhost: '#e8eaed',
  gGhost2: '#f1f3f4',
  gBg: '#f8f9fa',
  gSelected: '#e8f0fe',
  gGreen: '#137333', // auf Hellgrün ≥ 4,5:1
  gOrange: '#f9ab00',
};

export const STEP_COLOR = (n: number) => (n <= 3 ? C.blue : C.ga);
/** Füllfarben für Flächen mit weißer Schrift/Icons – Weiß darauf ≥ 4,5:1 (WCAG AA) */
export const FILL = {blue: '#2563eb', ga: '#c2410c', green: '#047857'};
export const STEP_FILL = (n: number) => (n <= 3 ? FILL.blue : FILL.ga);
