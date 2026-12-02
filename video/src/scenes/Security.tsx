import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {pop, tw} from '../lib/anim';
import {sceneTiming} from '../lib/timing';
import {C, FILL, FPS, SANS} from '../theme';
import {Icon} from '../ui/Icon';
import {SceneFrame} from './common';

const Rule: React.FC<{at: number; icon: string; text: string; bad?: boolean}> = ({at, icon, text, bad = true}) => {
  const f = useCurrentFrame();
  const t = tw(f, at - 6, 24);
  const s = pop(f, at + 4, 10, 220);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 26,
        opacity: t,
        transform: `translateX(${(1 - t) * 50}px)`,
        padding: '20px 28px',
        borderRadius: 22,
        background: 'rgba(255,255,255,.06)',
        border: '1px solid rgba(255,255,255,.12)',
        marginTop: 20,
      }}
    >
      <div style={{position: 'relative', width: 64, height: 64, borderRadius: 18, background: 'rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Icon name={icon} size={36} color="#e2e8f0" />
        <div
          style={{
            position: 'absolute',
            right: -10,
            bottom: -10,
            width: 32,
            height: 32,
            borderRadius: 16,
            background: bad ? C.red : FILL.green,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${s})`,
          }}
        >
          <Icon name={bad ? 'close' : 'check'} size={22} color="#fff" />
        </div>
      </div>
      <div style={{fontSize: 38, fontWeight: 500, color: '#fff'}}>{text}</div>
    </div>
  );
};

export const Security: React.FC = () => {
  const f = useCurrentFrame();
  const {cue} = sceneTiming('security');
  const s = pop(f, 4, 12, 140);
  const pulse = 0.5 + 0.5 * Math.sin((f / FPS) * 3);
  const head = tw(f, cue('warn') - 4, 26);
  return (
    <SceneFrame id="security">
      <AbsoluteFill style={{fontFamily: SANS}}>
        <AbsoluteFill style={{background: `radial-gradient(50% 50% at 25% 50%, rgba(239,68,68,${0.12 + 0.06 * pulse}) 0%, transparent 70%)`}} />
        <div
          style={{
            position: 'absolute',
            left: 260,
            top: 300,
            width: 300,
            height: 380,
            transform: `scale(${s}) rotate(${(1 - s) * -10}deg)`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 30,
              background: 'linear-gradient(160deg, rgba(255,255,255,.16), rgba(255,255,255,.04))',
              border: '1px solid rgba(255,255,255,.2)',
              boxShadow: `0 0 ${60 + 40 * pulse}px rgba(239,68,68,.45), 0 40px 80px rgba(0,0,0,.5)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
            }}
          >
            <div style={{fontSize: 90, fontWeight: 700, color: '#fff'}}>{'{ }'}</div>
            <div style={{fontSize: 30, color: C.slate, fontWeight: 500}}>.json</div>
          </div>
          <div
            style={{
              position: 'absolute',
              right: -40,
              bottom: -40,
              width: 120,
              height: 120,
              borderRadius: 60,
              background: `linear-gradient(145deg, ${C.red}, #991b1b)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 20px 40px rgba(239,68,68,.5)',
            }}
          >
            <Icon name="lock" size={64} color="#fff" />
          </div>
        </div>
        <div style={{position: 'absolute', left: 720, top: 220, width: 1060}}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 20px',
              borderRadius: 999,
              background: 'rgba(239,68,68,.18)',
              border: `1px solid ${C.red}`,
              color: '#fecaca',
              fontSize: 26,
              fontWeight: 700,
              opacity: head,
            }}
          >
            <Icon name="warning" size={28} color={C.red} /> Wichtig
          </div>
          <div style={{fontSize: 60, fontWeight: 700, color: '#fff', lineHeight: 1.12, marginTop: 20, letterSpacing: -1, opacity: head, transform: `translateY(${(1 - head) * 20}px)`}}>
            Die JSON-Datei ist ein Zugangsschlüssel.
          </div>
          <div style={{marginTop: 26}}>
            <Rule at={cue('mail')} icon="mail" text="Nicht per E-Mail verschicken" />
            <Rule at={cue('git')} icon="folder" text="Nicht in Git oder öffentliche Ordner" />
            <Rule at={cue('del')} icon="delete" text="Alte Schlüssel in der Cloud Console löschen" bad={false} />
          </div>
        </div>
      </AbsoluteFill>
    </SceneFrame>
  );
};
