import raw from '../generated/timing.json';
import {FPS} from '../theme';

export type Word = {text: string; t: number};
export type Caption = {start: number; end: number; words: Word[]};
export type Segment = {file: string; start: number; duration: number};
export type SceneTiming = {duration: number; lead: number; tail: number; segments: Segment[]; cues: Record<string, number>; captions: Caption[]};

export const TIMING = raw as unknown as Record<string, SceneTiming>;

export const SCENES = ['intro', 'overview', 'step1', 'step2', 'step3', 'keyhint', 'security', 'step4', 'step5', 'outro'] as const;
export type SceneId = (typeof SCENES)[number];

/** Pause vor bzw. nach dem Sprechertext (Sekunden) – kommt aus tts/script.json. */
export const lead = (id: SceneId) => TIMING[id].lead;
export const sceneFrames = (id: SceneId) => Math.ceil((TIMING[id].lead + TIMING[id].duration + TIMING[id].tail) * FPS);

export const sceneTiming = (id: SceneId) => {
  const t = TIMING[id];
  const L = lead(id);
  const cue = (name: string, offSec = 0) => {
    const v = t.cues[name];
    if (v === undefined) throw new Error(`Cue "${name}" fehlt in Szene ${id}`);
    return Math.round((L + v + offSec) * FPS);
  };
  // Ende der ersten Untertitelzeile ("Schritt X: …") = Start der Browser-Ansicht
  const introEnd = t.captions.length > 1 ? Math.round((L + t.captions[1].start) * FPS) : 0;
  /** Frame, an dem das erste Wort mit `part` gesprochen wird. */
  const word = (part: string, offSec = 0) => {
    for (const c of t.captions) for (const w of c.words) if (w.text.includes(part)) return Math.round((L + w.t + offSec) * FPS);
    throw new Error(`Wort "${part}" fehlt in Szene ${id}`);
  };
  return {cue, word, introEnd, total: sceneFrames(id), lead: L, timing: t};
};
