import React from 'react';
import {useCurrentFrame} from 'remotion';
import {StepTitle} from '../fx/Overlay';
import {Callouts, Cursor, Spotlights} from '../fx/Pointer';
import {CamKey, Screen, Stage, focus, wide} from '../fx/Stage';
import {tw, typeEnd, vis} from '../lib/anim';
import {sceneTiming} from '../lib/timing';
import {C} from '../theme';
import {GA, GaAccessPage, GaAddPanel, GaAdminOverview, GaHome} from '../ui/ga';
import {SA_EMAIL, SADETAIL, SaDetailPage, copyIconPos} from '../ui/gcp';
import {center} from '../ui/kit';
import {SceneFrame} from './common';

const GA_URL = 'analytics.google.com';

/** Kamerafahrt (auch von der Fortschrittsleiste genutzt, um beim Zoomen auszuweichen). */
export const step4Cam = (): CamKey[] => {
  const {cue, total} = sceneTiming('step4');
  const addClick = cue('add') + 4;
  void total;
  return [
    focus(cue('copy') - 40, 560, SADETAIL.emailY, 1.5),
    wide(cue('ga') - 6, 36),
    focus(cue('admin') - 34, 200, 640, 1.5),
    focus(cue('prop') - 26, 360, 140, 1.6),
    focus(cue('aam') - 30, 320, 440, 1.45),
    focus(cue('plus') - 64, 1300, 200, 1.5),
    focus(cue('paste') - 26, 1100, 250, 1.4),
    focus(cue('viewer') - 26, 1000, 460, 1.4),
    focus(cue('add') - 28, 1260, 170, 1.4),
    wide(addClick + 24, 44),
  ];
};

export const Step4: React.FC = () => {
  const f = useCurrentFrame();
  const {cue, introEnd, total} = sceneTiming('step4');
  const enter = introEnd - 4;

  const cp = copyIconPos();
  const copyClick = cue('copy') + 4;
  const gaType = cue('ga') + 2;
  const gaLoaded = typeEnd(GA_URL, gaType, 34) + 6;
  const adminClick = cue('admin') + 4;
  const aamClick = cue('aam') + 4;
  const plusClick = cue('plus') + 4;
  const usersClick = cue('addusers') + 4;
  const pasteClick = cue('paste') + 4;
  const viewerClick = cue('viewer') + 4;
  const addClick = cue('add') + 4;

  const panel = tw(f, usersClick + 6, 22) * (1 - tw(f, addClick + 6, 20));
  const aam = GA.nav('propertyAccess');
  const role = GA.role(4);

  return (
    <SceneFrame id="step4">
      <StepTitle n={4} title="Service Account in GA4 freigeben" tool="ga" from={0} to={introEnd} />
      <Stage
        enter={enter}
        exit={total}
        urls={[
          {at: 0, text: 'console.cloud.google.com/iam-admin/serviceaccounts/details'},
          {at: gaType - 4, text: GA_URL, typeAt: gaType, cps: 34},
          {at: gaLoaded + 4, text: 'analytics.google.com/analytics/web/'},
        ]}
        cam={step4Cam()}
      >
        <Screen from={enter} to={gaLoaded}>
          <SaDetailPage tab="details" pressed={f >= copyClick - 2 && f < copyClick + 8 ? 'copy' : null} copied={vis(f, copyClick + 2, copyClick + 70, 8)} />
        </Screen>
        <Screen from={gaLoaded} to={adminClick + 8}>
          <GaHome adminHover={f >= adminClick - 14} />
        </Screen>
        <Screen from={adminClick + 8} to={aamClick + 8}>
          <GaAdminOverview propActive={f >= cue('prop') - 4 && f < cue('aam') - 10} hover={f >= aamClick - 10 ? 'propertyAccess' : null} />
        </Screen>
        <Screen from={aamClick + 8}>
          <GaAccessPage
            menu={tw(f, plusClick + 2, 12) * (1 - tw(f, usersClick + 4, 8))}
            plusPressed={f >= plusClick - 2 && f < plusClick + 8}
            addHover={f >= usersClick - 10}
            newRow={tw(f, addClick + 24, 18)}
          />
          <GaAddPanel
            slide={panel}
            email={f >= pasteClick + 14 ? SA_EMAIL : ''}
            focused={f >= pasteClick}
            role={f >= viewerClick ? 4 : 5}
            addPressed={f >= addClick - 2 && f < addClick + 8}
            keycap={vis(f, pasteClick + 4, pasteClick + 64, 8)}
          />
        </Screen>

        <Spotlights
          items={[
            {x: cp.x - 16, y: cp.y - 16, w: 32, h: 32, from: cue('copy') - 16, to: copyClick + 14, r: 20},
            {x: 16, y: GA.admin.y - 16, w: 48, h: 32, from: cue('admin') - 16, to: adminClick + 10, r: 20},
            {...GA.propPicker, from: cue('prop') - 6, to: cue('aam') - 14, r: 10},
            {...aam, from: cue('aam') - 16, to: aamClick + 10, r: 22},
            {x: GA.plus.x - 24, y: GA.plus.y - 24, w: 48, h: 48, from: cue('plus') - 16, to: plusClick + 8, r: 32},
            {...GA.addUsers, from: cue('addusers') - 10, to: usersClick + 8, r: 6},
            {...GA.email, from: cue('paste') - 10, to: pasteClick + 44, r: 8},
            {...role, from: cue('viewer') - 14, to: viewerClick + 22, r: 10},
            {...GA.addBtn, from: cue('add') - 14, to: addClick + 8, r: 24},
            {x: 440, y: 268, w: 1060, h: 54, from: addClick + 40, to: total - 20, r: 6, color: C.green, dim: false},
          ]}
        />
        <Callouts
          items={[
            {x: cp.x + 18, y: cp.y, side: 'right', title: 'Copy', from: cue('copy') - 40, to: copyClick + 16},
            {x: 66, y: GA.admin.y, side: 'right', title: 'Admin', from: cue('admin') - 10, to: adminClick + 30, color: C.ga},
            {x: GA.plus.x - 30, y: GA.plus.y, side: 'left', title: '+', from: cue('plus') - 10, to: plusClick + 6, color: C.ga},
          ]}
        />
        <Cursor
          from={enter + 20}
          acts={[
            {at: copyClick, x: cp.x, y: cp.y},
            {at: gaLoaded + 10, x: 700, y: 500, click: false, dur: 30},
            {at: adminClick, x: GA.admin.x, y: GA.admin.y},
            {at: cue('prop') + 8, x: 330, y: 40, click: false},
            {at: aamClick, x: 300, y: center(aam).y},
            {at: plusClick, x: GA.plus.x, y: GA.plus.y},
            {at: usersClick, x: 1330, y: center(GA.addUsers).y},
            {at: pasteClick, x: 1000, y: center(GA.email).y},
            {at: viewerClick, x: role.x + 16, y: center(role).y},
            {at: addClick, x: center(GA.addBtn).x, y: center(GA.addBtn).y},
          ]}
        />
      </Stage>
    </SceneFrame>
  );
};
