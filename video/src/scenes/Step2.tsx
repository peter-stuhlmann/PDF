import React from 'react';
import {useCurrentFrame} from 'remotion';
import {StepTitle} from '../fx/Overlay';
import {Callouts, Cursor, Spotlights} from '../fx/Pointer';
import {CamKey, Screen, Stage, focus, wide} from '../fx/Stage';
import {tw, typeEnd, typed, vis} from '../lib/anim';
import {sceneTiming} from '../lib/timing';
import {C} from '../theme';
import {APIS_NAV, CREDS, CreateMenu, CreateSaPage, CredentialsPage, EnabledApisPage, SAFORM, SA_NAME, SaFormState} from '../ui/gcp';
import {Toast, center} from '../ui/kit';
import {SceneFrame} from './common';

/** Kamerafahrt (auch von der Fortschrittsleiste genutzt, um beim Zoomen auszuweichen). */
export const step2Cam = (): CamKey[] => {
  const {cue, total} = sceneTiming('step2');
  const saClick = cue('sa') + 4;
  const doneClick = cue('done') + 4;
  void total;
  return [
    focus(cue('creds') - 36, 280, 260, 1.4),
    focus(cue('create') - 30, 680, 250, 1.4),
    focus(saClick + 4, 560, 330, 1.45),
    focus(cue('cac') - 24, 520, 400, 1.4),
    focus(cue('skip') - 30, 480, 380, 1.4),
    wide(doneClick + 12, 40),
  ];
};

export const Step2: React.FC = () => {
  const f = useCurrentFrame();
  const {cue, word, introEnd, total} = sceneTiming('step2');
  const enter = introEnd - 4;

  const credsClick = cue('creds') + 4;
  const createClick = cue('create') + 4;
  const saClick = cue('sa') + 4;
  const nameClick = cue('name') + 6;
  const typeAt = Math.max(nameClick + 16, word('ga4-reporting-bot') - 24);
  const typedEnd = typeEnd(SA_NAME, typeAt, 14);
  const cacClick = cue('cac') + 4;
  const contClick = cue('skip') + 4;
  const doneClick = cue('done') + 4;

  const state: SaFormState = f < cacClick + 8 ? 'details' : f < contClick + 8 ? 'perm' : 'principals';
  const name = typed(SA_NAME, f, typeAt, 14);
  const pressed = f >= cacClick - 2 && f < cacClick + 8 ? 'cac' : f >= contClick - 2 && f < contClick + 8 ? 'cont' : f >= doneClick - 2 && f < doneClick + 8 ? 'done' : null;

  const credItem = APIS_NAV.item(2);
  const create = CREDS.create;
  const saItem = CREDS.menuItem(2);
  const done = SAFORM.done('principals');
  const cont = SAFORM.cont;

  return (
    <SceneFrame id="step2">
      <StepTitle n={2} title="Service Account erstellen" tool="gcp" from={0} to={introEnd} />
      <Stage
        enter={enter}
        exit={total}
        urls={[
          {at: 0, text: 'console.cloud.google.com/apis/dashboard'},
          {at: credsClick + 6, text: 'console.cloud.google.com/apis/credentials'},
          {at: saClick + 8, text: 'console.cloud.google.com/iam-admin/serviceaccounts/create'},
          {at: doneClick + 14, text: 'console.cloud.google.com/apis/credentials'},
        ]}
        cam={step2Cam()}
      >
        <Screen from={enter} to={credsClick + 6}>
          <EnabledApisPage />
        </Screen>
        <Screen from={credsClick + 6} to={saClick + 8}>
          <CredentialsPage hasSA={false} createPressed={f >= createClick - 2 && f < createClick + 8} />
          <CreateMenu o={tw(f, createClick + 2, 12) * (1 - tw(f, saClick + 4, 8))} hover={f >= saClick - 10 ? 2 : -1} />
        </Screen>
        <Screen from={saClick + 8} to={doneClick + 14}>
          <CreateSaPage
            state={state}
            name={name}
            nameFocus={f >= nameClick && f < cue('id') + 10}
            idValue={name}
            idGlow={vis(f, cue('id') - 4, cue('cac') - 10)}
            pressed={pressed}
          />
        </Screen>
        <Screen from={doneClick + 14}>
          <CredentialsPage hasSA flash={vis(f, doneClick + 20, total, 20)} />
          <Toast x={760} y={760} o={vis(f, doneClick + 24, total - 10, 14)} label="Service account created" />
        </Screen>

        <Spotlights
          items={[
            {...credItem, from: cue('creds') - 18, to: credsClick + 12, r: 24},
            {...create, from: cue('create') - 18, to: createClick + 8, r: 22},
            {...saItem, from: cue('sa') - 14, to: saClick + 8, r: 6},
            {...SAFORM.name, from: cue('name') - 4, to: typedEnd + 14, r: 8},
            {x: SAFORM.id.x, y: SAFORM.id.y, w: SAFORM.id.w, h: SAFORM.id.h + 34, from: cue('id') - 6, to: cue('cac') - 14, r: 8},
            {...SAFORM.cac, from: cue('cac') - 16, to: cacClick + 10, r: 24},
            {...cont, from: cue('skip') - 14, to: contClick + 8, r: 24},
            {...done, from: contClick + 10, to: doneClick + 10, r: 24},
          ]}
        />
        <Callouts
          items={[
          ]}
        />
        <Cursor
          from={enter + 20}
          acts={[
            {at: credsClick, x: 110, y: center(credItem).y},
            {at: createClick, x: 560, y: center(create).y},
            {at: saClick, x: 620, y: center(saItem).y},
            {at: nameClick, x: 420, y: center(SAFORM.name).y},
            {at: cacClick, x: center(SAFORM.cac).x, y: center(SAFORM.cac).y},
            {at: contClick, x: center(cont).x, y: center(cont).y},
            {at: doneClick, x: center(done).x, y: center(done).y},
          ]}
        />
      </Stage>
    </SceneFrame>
  );
};
