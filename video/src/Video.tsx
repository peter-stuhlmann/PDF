import React from 'react';
import {AbsoluteFill, Series, useCurrentFrame} from 'remotion';
import {Background, ProgressBar} from './fx/Overlay';
import {tw} from './lib/anim';
import {camPose, CamKey} from './fx/Stage';
import {SCENES, SceneId, sceneFrames} from './lib/timing';
import {Intro} from './scenes/Intro';
import {Overview} from './scenes/Overview';
import {Step1, step1Cam} from './scenes/Step1';
import {Step2, step2Cam} from './scenes/Step2';
import {Step3, step3Cam} from './scenes/Step3';
import {KeyHint} from './scenes/KeyHint';
import {Security} from './scenes/Security';
import {Step4, step4Cam} from './scenes/Step4';
import {Step5, step5Cam} from './scenes/Step5';
import {Outro} from './scenes/Outro';

const COMPONENTS: Record<SceneId, React.FC> = {
  intro: Intro,
  overview: Overview,
  step1: Step1,
  step2: Step2,
  step3: Step3,
  keyhint: KeyHint,
  security: Security,
  step4: Step4,
  step5: Step5,
  outro: Outro,
};

const CAMS: Partial<Record<SceneId, () => CamKey[]>> = {step1: step1Cam, step2: step2Cam, step3: step3Cam, step4: step4Cam, step5: step5Cam};

const STEP_OF: Partial<Record<SceneId, number>> = {step1: 1, step2: 2, step3: 3, keyhint: 3, security: 3, step4: 4, step5: 5};

export const sceneStarts = () => {
  let acc = 0;
  return SCENES.map((id) => {
    const s = {id, from: acc, dur: sceneFrames(id)};
    acc += s.dur;
    return s;
  });
};

export const totalFrames = () => SCENES.reduce((a, id) => a + sceneFrames(id), 0);

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  const starts = sceneStarts();
  const cur = starts.find((s) => f >= s.from && f < s.from + s.dur) ?? starts[starts.length - 1];
  const step = STEP_OF[cur.id] ?? 0;
  const first = starts.find((s) => s.id === 'step1')!;
  const outro = starts.find((s) => s.id === 'outro')!;
  const o = tw(f, first.from + 10, 20) * (1 - tw(f, outro.from - 6, 16));
  const since = starts.find((s) => STEP_OF[s.id] === step)?.from ?? 0;
  // Kamera-Zoom der aktuellen Szene direkt aus deren Keyframes – unabhängig von der Render-Reihenfolge
  const cam = CAMS[cur.id];
  const z = cam ? camPose(f - cur.from, cam()).z : 1;
  const away = Math.min(1, Math.max(0, (z - 1.02) / 0.2));
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${Math.round(-110 * away)}px)`}}>
      <ProgressBar active={step} opacity={o * (1 - away)} activeSince={since + 10} />
    </div>
  );
};

export const Video: React.FC = () => {
  return (
  <AbsoluteFill>
    <Background />
    <Series>
      {SCENES.map((id) => {
        const Comp = COMPONENTS[id];
        return (
          <Series.Sequence key={id} durationInFrames={sceneFrames(id)} name={id}>
            <Comp />
          </Series.Sequence>
        );
      })}
    </Series>
    <Progress />
  </AbsoluteFill>
  );
};
