import React from 'react';
import {useCurrentFrame} from 'remotion';
import {StepTitle} from '../fx/Overlay';
import {Callouts, Cursor, Spotlights} from '../fx/Pointer';
import {CamKey, Screen, Stage, focus, wide} from '../fx/Stage';
import {tw, typeEnd, typed} from '../lib/anim';
import {sceneTiming} from '../lib/timing';
import {C} from '../theme';
import {DRAWER, GCP, GcpDashboard, GcpDrawer, LIBRARY, LibraryPage, PRODUCT, ProductPage, PROJECT_DIALOG, ProjectDialog} from '../ui/gcp';
import {LoadBar, center} from '../ui/kit';
import {SceneFrame} from './common';

const URL = 'console.cloud.google.com';
const QUERY = 'Google Analytics Data API';

/** Kamerafahrt (auch von der Fortschrittsleiste genutzt, um beim Zoomen auszuweichen). */
export const step1Cam = (): CamKey[] => {
  const {cue, total} = sceneTiming('step1');
  const libClick = cue('library') + 4;
  const resClick = cue('result') + 4;
  void total;
  return [
    focus(cue('picker') - 40, 330, 200, 1.5),
    focus(cue('newproj') - 34, 900, 260, 1.4),
    focus(cue('menu') - 36, 280, 280, 1.5),
    wide(libClick + 6, 36),
    focus(cue('search') - 10, 760, 360, 1.3),
    focus(resClick + 10, 420, 300, 1.55),
    wide(total - 80, 50),
  ];
};

export const Step1: React.FC = () => {
  const f = useCurrentFrame();
  const {cue, introEnd, total} = sceneTiming('step1');
  const enter = introEnd - 4;

  const typeAt = Math.max(enter + 24, cue('url') - 6);
  const loaded = typeEnd(URL, typeAt, 30) + 6;
  const pickerClick = cue('picker') + 4;
  const newClick = cue('newproj') + 4;
  const menuClick = cue('menu') + 4;
  const dialogClose = Math.min(newClick + 70, menuClick - 24);
  const apisClick = cue('apis') + 4;
  const libClick = cue('library') + 4;
  const searchClick = cue('search') + 2;
  const qStart = searchClick + 10;
  const qEnd = typeEnd(QUERY, qStart, 22);
  const resClick = cue('result') + 4;
  const enableClick = cue('enable') + 4;
  const enabledAt = enableClick + 40;
  const doneAt = Math.max(cue('done'), enabledAt + 4);

  const dialog = tw(f, pickerClick + 2, 14) * (1 - tw(f, dialogClose, 12));
  const drawer = tw(f, menuClick + 2, 16) * (1 - tw(f, libClick + 4, 12));
  const fly = tw(f, apisClick + 2, 12);

  const picker = GCP.picker;
  const np = PROJECT_DIALOG.newProject;
  const lib = LIBRARY.search;
  const res = LIBRARY.result;
  const en = PRODUCT.enable;

  return (
    <SceneFrame id="step1">
      <StepTitle n={1} title="Google Analytics Data API aktivieren" tool="gcp" from={0} to={introEnd} />
      <Stage
        enter={enter}
        exit={total}
        urls={[{at: 0, text: URL, typeAt}]}
        cam={step1Cam()}
      >
        <LoadBar p={tw(f, loaded - 4, 34)} />
        <Screen from={loaded + 10} to={libClick + 8}>
          <GcpDashboard />
          <ProjectDialog o={dialog} newPressed={f >= newClick - 2 && f < newClick + 10} />
          <GcpDrawer open={drawer} apisHover={f >= apisClick - 6} fly={fly} libraryHover={f >= libClick - 6} />
        </Screen>
        <Screen from={libClick + 8} to={resClick + 8}>
          <LibraryPage
            query={typed(QUERY, f, qStart, 22)}
            focused={f >= searchClick}
            caret={f >= searchClick && f < qEnd + 20}
            results={tw(f, qEnd + 6, 16)}
            resultHover={f >= resClick - 10}
          />
        </Screen>
        <Screen from={resClick + 8}>
          <ProductPage
            state={f < enableClick + 4 ? 'idle' : f < enabledAt ? 'loading' : 'enabled'}
            pressed={f >= enableClick - 2 && f < enableClick + 6}
          />
        </Screen>

        <Spotlights
          items={[
            {...picker, from: cue('picker') - 24, to: pickerClick + 12},
            {...np, from: cue('newproj') - 20, to: dialogClose},
            {...DRAWER.apis, from: cue('apis') - 14, to: apisClick + 14, r: 24},
            {...DRAWER.library, from: cue('library') - 14, to: libClick + 10, r: 24},
            {...lib, from: cue('search') - 14, to: qEnd + 10, r: 32},
            {...res, from: cue('result') - 20, to: resClick + 10, r: 16},
            {...en, from: cue('enable') - 24, to: enableClick + 26, r: 28},
            {x: 352, y: 296, w: 200, h: 46, from: doneAt, to: total - 30, r: 28, color: C.green, dim: false},
          ]}
        />
        <Callouts
          items={[
          ]}
        />
        <Cursor
          from={loaded}
          acts={[
            {at: pickerClick, x: 300, y: 32},
            {at: newClick, x: center(np).x, y: center(np).y},
            {at: menuClick, x: 36, y: 32},
            {at: apisClick, x: 150, y: 244},
            {at: libClick, x: 420, y: 300},
            {at: searchClick, x: 700, y: center(lib).y},
            {at: resClick, x: 640, y: center(res).y},
            {at: enableClick, x: center(en).x, y: center(en).y},
          ]}
        />
      </Stage>
    </SceneFrame>
  );
};
