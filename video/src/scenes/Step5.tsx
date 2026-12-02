import React from 'react';
import {useCurrentFrame} from 'remotion';
import {StepTitle} from '../fx/Overlay';
import {Callouts, Cursor, Spotlights} from '../fx/Pointer';
import {CamKey, Screen, Stage, focus, wide} from '../fx/Stage';
import {vis} from '../lib/anim';
import {sceneTiming} from '../lib/timing';
import {C} from '../theme';
import {GA, GaAdminOverview, GaHome, GaPropertyDetails, pidCopyPos} from '../ui/ga';
import {center} from '../ui/kit';
import {SceneFrame} from './common';

/** Kamerafahrt (auch von der Fortschrittsleiste genutzt, um beim Zoomen auszuweichen). */
export const step5Cam = (): CamKey[] => {
  const {cue, total} = sceneTiming('step5');
  const adminClick = cue('admin') + 4;
  void total;
  return [
    focus(cue('admin') - 34, 200, 640, 1.5),
    focus(adminClick + 12, 280, 380, 1.5),
    focus(cue('pid') - 24, 1340, 120, 2.0),
    wide(total - 70, 50),
  ];
};

export const Step5: React.FC = () => {
  const f = useCurrentFrame();
  const {cue, introEnd, total} = sceneTiming('step5');
  const enter = introEnd - 4;

  const adminClick = cue('admin') + 4;
  const psClick = cue('ps') + 4;
  const copyClick = cue('copy') + 4;
  const pd = GA.nav('propertyDetails');
  const cp = pidCopyPos();

  return (
    <SceneFrame id="step5">
      <StepTitle n={5} title="Property-ID notieren" tool="ga" from={0} to={introEnd} />
      <Stage
        enter={enter}
        exit={total}
        urls={[{at: 0, text: 'analytics.google.com/analytics/web/'}]}
        cam={step5Cam()}
      >
        <Screen from={enter} to={adminClick + 8}>
          <GaHome adminHover={f >= adminClick - 14} />
        </Screen>
        <Screen from={adminClick + 8} to={psClick + 8}>
          <GaAdminOverview hover={f >= psClick - 10 ? 'propertyDetails' : null} />
        </Screen>
        <Screen from={psClick + 8}>
          <GaPropertyDetails copied={vis(f, copyClick + 2, total - 10, 8)} copyPressed={f >= copyClick - 2 && f < copyClick + 8} />
        </Screen>

        <Spotlights
          items={[
            {x: 16, y: GA.admin.y - 16, w: 48, h: 32, from: cue('admin') - 16, to: adminClick + 10, r: 20},
            {x: 92, y: 318, w: 316, h: 120, from: cue('ps') - 50, to: psClick + 10, r: 12},
            {x: GA.pid.x - 6, y: GA.pid.y, w: cp.x - GA.pid.x + 26, h: GA.pid.h, from: cue('pid') - 6, to: total - 20, r: 12, color: C.ga},
          ]}
        />
        <Callouts
          items={[
            {x: cp.x, y: cp.y - 18, side: 'top', title: 'Copy', from: cue('copy') - 40, to: copyClick + 16, color: C.ga},
            {x: 66, y: GA.admin.y, side: 'right', title: 'Admin', from: cue('admin') - 10, to: adminClick + 30, color: C.ga},
          ]}
        />
        <Cursor
          from={enter + 20}
          acts={[
            {at: adminClick, x: GA.admin.x, y: GA.admin.y},
            {at: psClick, x: 210, y: center(pd).y},
            {at: copyClick, x: cp.x, y: cp.y},
          ]}
        />
      </Stage>
    </SceneFrame>
  );
};
