import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {pop, tw} from '../lib/anim';
import {sceneTiming} from '../lib/timing';
import {C, SANS} from '../theme';
import {JsonCard, PidCard} from './Cards';
import {SceneFrame} from './common';

const Word: React.FC<{children: string; at: number; style?: React.CSSProperties}> = ({children, at, style}) => {
  const f = useCurrentFrame();
  const t = tw(f, at, 26);
  return (
    <span
      style={{
        display: 'inline-block',
        opacity: t,
        transform: `translateY(${(1 - t) * 40}px)`,
        filter: `blur(${(1 - t) * 12}px)`,
        marginRight: '0.25em',
        ...style,
      }}
    >
      {children}
    </span>
  );
};

export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const {cue} = sceneTiming('intro');
  const two = cue('two');
  const up = tw(f, two - 14, 40);
  const chip = tw(f, 4, 24);
  const s1 = pop(f, cue('json') - 4, 14, 140);
  const s2 = pop(f, cue('pid') - 4, 14, 140);
  const grad: React.CSSProperties = {
    background: `linear-gradient(90deg, ${C.sky} 0%, #fff 60%)`,
    WebkitBackgroundClip: 'text',
    color: 'transparent',
    // Platz für Unterlängen (g, y), sonst schneidet background-clip sie ab
    paddingBottom: '0.18em',
    marginBottom: '-0.18em',
  };
  return (
    <SceneFrame id="intro">
      <Sequence from={cue('json') - 8} durationInFrames={50} layout="none">
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={cue('pid') - 8} durationInFrames={50} layout="none">
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.35} />
      </Sequence>
      <AbsoluteFill style={{alignItems: 'center', fontFamily: SANS}}>
        <div style={{position: 'absolute', top: 330 - up * 210, transform: `scale(${1 - up * 0.32})`, transformOrigin: '50% 0%', textAlign: 'center', width: 1700}}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 22px',
              borderRadius: 999,
              border: '1px solid rgba(147,197,253,.4)',
              background: 'rgba(59,130,246,.14)',
              color: C.sky,
              fontSize: 26,
              fontWeight: 500,
              opacity: chip * (1 - up),
              transform: `translateY(${(1 - chip) * 20}px)`,
              marginBottom: 30,
            }}
          >
            Schritt-für-Schritt-Anleitung
          </div>
          <div style={{fontSize: 124, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05, color: '#fff'}}>
            <Word at={14} style={grad}>
              Google
            </Word>
            <Word at={20} style={grad}>
              Analytics
            </Word>
            <Word at={26} style={grad}>
              4
            </Word>
          </div>
          <div style={{fontSize: 124, fontWeight: 700, letterSpacing: -3, lineHeight: 1.1, color: '#fff'}}>
            <Word at={34}>API-Zugang</Word>
            <Word at={42}>einrichten</Word>
          </div>
        </div>
        <div style={{position: 'absolute', top: 410, fontSize: 30, color: C.slate, opacity: tw(f, two - 4, 20), letterSpacing: 4, textTransform: 'uppercase'}}>
          Am Ende haben Sie
        </div>
        <div style={{position: 'absolute', top: 480, display: 'flex', gap: 70}}>
          <div style={{transform: `translateY(${(1 - s1) * 120}px) scale(${0.7 + 0.3 * s1}) rotate(${(1 - s1) * -8}deg)`, opacity: Math.min(1, s1 * 1.5)}}>
            <JsonCard />
          </div>
          <div style={{transform: `translateY(${(1 - s2) * 120}px) scale(${0.7 + 0.3 * s2}) rotate(${(1 - s2) * 8}deg)`, opacity: Math.min(1, s2 * 1.5)}}>
            <PidCard />
          </div>
        </div>
      </AbsoluteFill>
    </SceneFrame>
  );
};
