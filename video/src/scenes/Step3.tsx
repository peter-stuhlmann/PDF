import React from 'react';
import {Easing, useCurrentFrame} from 'remotion';
import {StepTitle} from '../fx/Overlay';
import {Callouts, Cursor, Spotlights} from '../fx/Pointer';
import {CamKey, Screen, Stage, focus, wide} from '../fx/Stage';
import {lerp, pop, tw, vis} from '../lib/anim';
import {sceneTiming} from '../lib/timing';
import {C, SANS} from '../theme';
import {CREDS, CredentialsPage, SADETAIL, SaDetailPage} from '../ui/gcp';
import {Icon} from '../ui/Icon';
import {center} from '../ui/kit';
import {SceneFrame} from './common';

export const KEY_FILE = 'my-project-123456-1a2b3c4d5e6f.json';

/** Datei-Karte, die in den Download-Bereich des Browsers fliegt. */
const FlyingFile: React.FC<{start: number}> = ({start}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const s = pop(f, start, 12);
  const t = tw(f, start + 34, 36, 0, 1, Easing.inOut(Easing.cubic));
  const x = lerp(760, 1447, t);
  const y = lerp(380, -25, t) - Math.sin(Math.PI * t) * 120;
  const o = 1 - tw(f, start + 62, 10);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${s * (1 - 0.7 * t)})`,
        opacity: o,
        zIndex: 95,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '16px 22px',
        borderRadius: 16,
        background: '#fff',
        boxShadow: '0 20px 50px rgba(0,0,0,.35), 0 0 0 2px rgba(26,115,232,.35)',
        fontFamily: SANS,
        whiteSpace: 'nowrap',
      }}
    >
      <div style={{width: 52, height: 62, borderRadius: 8, background: '#e8f0fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 18, color: C.gBlue}}>
        {'{ }'}
      </div>
      <div>
        <div style={{fontSize: 18, fontWeight: 500, color: C.gText}}>{KEY_FILE}</div>
        <div style={{fontSize: 15, color: C.gText2, display: 'flex', alignItems: 'center', gap: 6, marginTop: 4}}>
          <Icon name="download" size={18} color={C.gGreen} /> Private key saved to your computer
        </div>
      </div>
    </div>
  );
};

/** Kamerafahrt (auch von der Fortschrittsleiste genutzt, um beim Zoomen auszuweichen). */
export const step3Cam = (): CamKey[] => {
  const {cue, total} = sceneTiming('step3');
  const rowClick = cue('row') + 4;
  const createClick = cue('create') + 4;
  void total;
  return [
    focus(cue('row') - 36, 700, 520, 1.35),
    focus(rowClick + 10, 300, 280, 1.5),
    focus(cue('new') + 4, 760, 360, 1.3),
    wide(createClick + 10, 46),
  ];
};

export const Step3: React.FC = () => {
  const f = useCurrentFrame();
  const {cue, introEnd, total} = sceneTiming('step3');
  const enter = introEnd - 4;

  const rowClick = cue('row') + 4;
  const keysClick = cue('keys') + 4;
  const addClick = cue('add') + 4;
  const newClick = cue('new') + 4;
  const jsonClick = cue('json') + 4;
  const createClick = cue('create') + 4;
  const dlStart = createClick + 12;

  const pressed =
    f >= addClick - 2 && f < addClick + 8 ? 'add' : f >= createClick - 2 && f < createClick + 8 ? 'create' : null;
  const modal = tw(f, newClick + 6, 14) * (1 - tw(f, createClick + 6, 10));

  const tab = SADETAIL.keysTab;
  const add = SADETAIL.addKey;
  const cn = SADETAIL.createNew;
  const cr = SADETAIL.create;

  return (
    <SceneFrame id="step3">
      <StepTitle n={3} title="JSON-Schlüssel herunterladen" tool="gcp" from={0} to={introEnd} />
      <Stage
        enter={enter}
        exit={total}
        download={dlStart + 30}
        urls={[
          {at: 0, text: 'console.cloud.google.com/apis/credentials'},
          {at: rowClick + 8, text: 'console.cloud.google.com/iam-admin/serviceaccounts/details'},
        ]}
        cam={step3Cam()}
      >
        <Screen from={enter} to={rowClick + 8}>
          <CredentialsPage hasSA rowHover={f >= rowClick - 10} />
        </Screen>
        <Screen from={rowClick + 8}>
          <SaDetailPage
            tab={f < keysClick + 4 ? 'details' : 'keys'}
            addMenu={tw(f, addClick + 2, 12) * (1 - tw(f, newClick + 4, 8))}
            menuHover={f >= newClick - 10}
            modal={modal}
            jsonOn
            pressed={pressed}
            keyRow={tw(f, dlStart + 70, 18)}
          />
          <FlyingFile start={dlStart} />
        </Screen>

        <Spotlights
          items={[
            {...CREDS.saRow, from: cue('row') - 20, to: rowClick + 10, r: 6},
            {...tab, from: cue('keys') - 16, to: keysClick + 12, r: 10},
            {...add, from: cue('add') - 14, to: addClick + 8, r: 24},
            {...cn, from: cue('new') - 12, to: newClick + 8, r: 6},
            {x: 476, y: 350, w: 260, h: 48, from: cue('json') - 12, to: jsonClick + 18, r: 10},
            {...cr, from: cue('create') - 12, to: createClick + 8, r: 24},
          ]}
        />
        <Callouts
          items={[
          ]}
        />
        <Cursor
          from={enter + 20}
          acts={[
            {at: rowClick, x: 560, y: CREDS.saEmail.y},
            {at: keysClick, x: center(tab).x, y: center(tab).y},
            {at: addClick, x: center(add).x, y: center(add).y},
            {at: newClick, x: 150, y: center(cn).y},
            {at: jsonClick, x: SADETAIL.json.x, y: SADETAIL.json.y},
            {at: createClick, x: center(cr).x, y: center(cr).y},
            {at: dlStart + 40, x: 1200, y: 640, click: false, dur: 40},
          ]}
        />
      </Stage>
    </SceneFrame>
  );
};
