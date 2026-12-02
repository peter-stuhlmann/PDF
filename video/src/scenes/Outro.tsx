import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile, useCurrentFrame} from 'remotion';
import {pop, tw} from '../lib/anim';
import {sceneTiming} from '../lib/timing';
import {C, FILL, FPS, SANS} from '../theme';
import {Icon} from '../ui/Icon';
import {JsonCard, PidCard} from './Cards';
import {SceneFrame} from './common';

export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const {cue, word, total, lead, timing} = sceneTiming('outro');
  const sheetAt = word('Merkblatt') - 30;
  const shift = tw(f, sheetAt, 40, 0, 1, Easing.inOut(Easing.cubic));
  const sheet = pop(f, sheetAt + 10, 14, 120);
  const head = pop(f, 2, 12, 160);
  return (
    <SceneFrame id="outro">
      <AbsoluteFill style={{fontFamily: SANS}}>
        <div
          style={{
            position: 'absolute',
            top: 150,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 24,
            transform: `scale(${head}) translateX(${-shift * 330}px)`,
          }}
        >
          <div style={{width: 92, height: 92, borderRadius: 46, background: FILL.green, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 60px ${C.green}88`}}>
            <Icon name="check" size={62} color="#fff" />
          </div>
          <div style={{fontSize: 104, fontWeight: 700, color: '#fff', letterSpacing: -2}}>Geschafft!</div>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 360,
            left: 0,
            right: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 70,
            opacity: 1,
            transform: `translateX(${-shift * 400}px) scale(${1 - shift * 0.26})`,
            transformOrigin: '50% 30%',
          }}
        >
          <div>
            <JsonCard checkAt={cue('check1') + 40} />
          </div>
          <div>
            <PidCard checkAt={cue('check2') + 10} />
          </div>
        </div>
        {f >= sheetAt && (
          <div
            style={{
              position: 'absolute',
              left: 1180,
              top: 120,
              width: 560,
              transform: `translateY(${(1 - sheet) * 200}px) rotate(${4 - 6 * (1 - sheet)}deg)`,
              opacity: Math.min(1, sheet * 1.4),
            }}
          >
            <Img
              src={staticFile('merkblatt.png')}
              style={{width: 560, borderRadius: 10, boxShadow: '0 50px 110px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.15)'}}
            />
            <div
              style={{
                position: 'absolute',
                left: -40,
                bottom: 90,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '14px 24px',
                borderRadius: 999,
                background: C.navy2,
                border: '1px solid rgba(255,255,255,.18)',
                color: '#fff',
                fontSize: 28,
                fontWeight: 500,
                boxShadow: '0 20px 40px rgba(0,0,0,.5)',
              }}
            >
              <Icon name="description" size={32} color={C.sky} /> Merkblatt als PDF
            </div>
          </div>
        )}
      </AbsoluteFill>
    </SceneFrame>
  );
};
