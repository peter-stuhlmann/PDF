import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {SceneFade} from '../fx/Overlay';
import {SceneId, sceneTiming} from '../lib/timing';
import {FPS} from '../theme';

/** Rahmen jeder Szene: Ein-/Ausblendung und Sprecher-Audio (je Abschnitt).
 *  Untertitel werden nicht eingebrannt, sondern als SRT/VTT-Dateien erzeugt (tts/generate.py). */
export const SceneFrame: React.FC<{id: SceneId; children: React.ReactNode}> = ({id, children}) => {
  const {total, lead, timing} = sceneTiming(id);
  return (
    <SceneFade total={total}>
      {children}
      {timing.segments.map((s) => (
        <Sequence key={s.file} from={Math.round((lead + s.start) * FPS)} layout="none">
          <Audio src={staticFile(`audio/${s.file}`)} />
        </Sequence>
      ))}
    </SceneFade>
  );
};
