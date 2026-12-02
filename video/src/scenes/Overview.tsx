import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {pop, tw} from '../lib/anim';
import {sceneTiming} from '../lib/timing';
import {C, SANS, STEP_COLOR, STEP_FILL} from '../theme';
import {Icon} from '../ui/Icon';
import {SceneFrame} from './common';

const LABELS = ['Data API\naktivieren', 'Service Account\nerstellen', 'JSON-Schlüssel\nherunterladen', 'In GA4\nfreigeben', 'Property-ID\nnotieren'];
const X = (i: number) => 360 + i * 300;
const Y = 600;

const Bracket: React.FC<{x1: number; x2: number; label: string; icon: string; color: string; at: number}> = ({x1, x2, label, icon, color, at}) => {
  const f = useCurrentFrame();
  const t = tw(f, at - 6, 30);
  const w = (x2 - x1) * t;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: (x1 + x2) / 2 - w / 2,
          top: Y - 120,
          width: w,
          height: 30,
          borderTop: `3px solid ${color}`,
          borderLeft: `3px solid ${color}`,
          borderRight: `3px solid ${color}`,
          borderRadius: '14px 14px 0 0',
          opacity: t,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: (x1 + x2) / 2,
          top: Y - 200,
          transform: `translate(-50%, ${(1 - t) * 16}px)`,
          opacity: t,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 22px',
          borderRadius: 999,
          background: `${color}26`,
          border: `1px solid ${color}99`,
          color: '#fff',
          fontSize: 28,
          fontWeight: 500,
          whiteSpace: 'nowrap',
        }}
      >
        <Icon name={icon} size={30} color={color} />
        {label}
      </div>
    </>
  );
};

export const Overview: React.FC = () => {
  const f = useCurrentFrame();
  const {cue} = sceneTiming('overview');
  const line = tw(f, 24, 70);
  return (
    <SceneFrame id="overview">
      <AbsoluteFill style={{fontFamily: SANS}}>
        <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', opacity: tw(f, 4, 24), transform: `translateY(${(1 - tw(f, 4, 24)) * 20}px)`}}>
          <div style={{fontSize: 72, fontWeight: 700, color: '#fff', letterSpacing: -1.5}}>In 5 Schritten zum API-Zugang</div>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 20, color: C.slate, fontSize: 28}}>
            <Icon name="schedule" size={30} color={C.slate} /> nur wenige Minuten
          </div>
        </div>
        <div style={{position: 'absolute', left: X(0), top: Y - 2, width: (X(4) - X(0)) * line, height: 4, borderRadius: 2, background: 'linear-gradient(90deg, #3b82f6, #f97316)', opacity: 0.6}} />
        {LABELS.map((label, i) => {
          const n = i + 1;
          const s = pop(f, 20 + i * 9, 12, 160);
          const color = STEP_COLOR(n);
          const lit = n <= 3 ? tw(f, cue('cloud') - 4, 20) * (1 - tw(f, cue('ga') - 4, 20) * 0.6) : tw(f, cue('ga') - 4, 20);
          return (
            <React.Fragment key={n}>
              <div
                style={{
                  position: 'absolute',
                  left: X(i) - 60,
                  top: Y - 60,
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  background: `linear-gradient(145deg, ${STEP_FILL(n)}, ${n <= 3 ? '#1e3a8a' : '#9a3412'})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: 56,
                  fontWeight: 700,
                  transform: `scale(${s * (1 + 0.08 * lit)})`,
                  boxShadow: `0 0 ${20 + 50 * lit}px ${color}${lit > 0.1 ? 'aa' : '44'}, inset 0 1px 0 rgba(255,255,255,.3)`,
                }}
              >
                {n}
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: X(i) - 140,
                  top: Y + 84,
                  width: 280,
                  textAlign: 'center',
                  color: '#fff',
                  fontSize: 28,
                  fontWeight: 500,
                  lineHeight: 1.25,
                  whiteSpace: 'pre-line',
                  opacity: tw(f, 30 + i * 9, 20),
                }}
              >
                {label}
              </div>
            </React.Fragment>
          );
        })}
        <Bracket x1={X(0) - 80} x2={X(2) + 80} label="Google Cloud Console" icon="cloud" color={C.blue} at={cue('cloud')} />
        <Bracket x1={X(3) - 80} x2={X(4) + 80} label="Google Analytics" icon="bar_chart" color={C.ga} at={cue('ga')} />
      </AbsoluteFill>
    </SceneFrame>
  );
};
