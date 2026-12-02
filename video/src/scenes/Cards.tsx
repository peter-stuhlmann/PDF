import React from 'react';
import {useCurrentFrame} from 'remotion';
import {pop} from '../lib/anim';
import {C, FILL, FPS, MONO, SANS} from '../theme';
import {Icon} from '../ui/Icon';

const Glass: React.FC<{children: React.ReactNode; accent: string; phase?: number; style?: React.CSSProperties}> = ({children, accent, phase = 0, style}) => {
  const f = useCurrentFrame();
  // sanftes Pulsieren des Leuchtens (statt Schweben – Text würde aufs Pixelraster springen)
  const glow = 0.5 + 0.5 * Math.sin((f / FPS) * 1.6 + phase);
  return (
  <div
    style={{
      width: 540,
      height: 300,
      borderRadius: 30,
      padding: 34,
      boxSizing: 'border-box',
      background: 'linear-gradient(160deg, rgba(255,255,255,.12) 0%, rgba(255,255,255,.035) 100%)',
      border: '1px solid rgba(255,255,255,.16)',
      boxShadow: `0 40px 90px rgba(0,0,0,.45), 0 0 ${60 + 50 * glow}px ${accent}${Math.round(24 + 40 * glow).toString(16)}, inset 0 1px 0 rgba(255,255,255,.2)`,
      borderColor: `rgba(255,255,255,${0.12 + 0.12 * glow})`,
      position: 'relative',
      fontFamily: SANS,
      color: '#fff',
      ...style,
    }}
  >
    {children}
  </div>
  );
};

const Tile: React.FC<{from: string; to: string; children: React.ReactNode}> = ({from, to, children}) => (
  <div
    style={{
      width: 72,
      height: 72,
      borderRadius: 20,
      background: `linear-gradient(145deg, ${from}, ${to})`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      fontSize: 28,
      boxShadow: `0 12px 30px ${from}66`,
    }}
  >
    {children}
  </div>
);

const Check: React.FC<{at?: number}> = ({at}) => {
  const f = useCurrentFrame();
  if (at === undefined || f < at) return null;
  const s = pop(f, at, 10, 200);
  return (
    <div
      style={{
        position: 'absolute',
        right: -22,
        top: -22,
        width: 64,
        height: 64,
        borderRadius: 32,
        background: FILL.green,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${s}) rotate(${(1 - s) * -60}deg)`,
        boxShadow: `0 0 0 ${12 * (1 - Math.min(1, (f - at) / 30))}px ${C.green}55, 0 10px 30px ${C.green}88`,
      }}
    >
      <Icon name="check" size={40} color="#fff" />
    </div>
  );
};

export const JsonCard: React.FC<{checkAt?: number}> = ({checkAt}) => (
  <Glass accent={C.blue}>
    <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
      <Tile from={FILL.blue} to={C.indigo}>{'{ }'}</Tile>
      <div>
        <div style={{fontSize: 34, fontWeight: 700}}>JSON-Schlüsseldatei</div>
        <div style={{fontSize: 18, color: C.sky}}>Service-Account-Key</div>
      </div>
    </div>
    <div style={{fontFamily: MONO, fontSize: 17, lineHeight: 1.6, marginTop: 26, color: C.slate}}>
      <div>
        {'{ '}
        <span style={{color: C.sky}}>"type"</span>: <span style={{color: '#86efac'}}>"service_account"</span>,
      </div>
      <div>
        {'  '}
        <span style={{color: C.sky}}>"client_email"</span>: <span style={{color: '#86efac'}}>"…iam.gserviceaccount.com"</span>,
      </div>
      <div>
        {'  '}
        <span style={{color: C.sky}}>"private_key"</span>: <span style={{color: '#86efac'}}>"-----BEGIN …"</span> {'}'}
      </div>
    </div>
    <Check at={checkAt} />
  </Glass>
);

export const PidCard: React.FC<{checkAt?: number}> = ({checkAt}) => (
  <Glass accent={C.ga} phase={1.7}>
    <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
      <Tile from={FILL.ga} to="#9a3412">#</Tile>
      <div>
        <div style={{fontSize: 34, fontWeight: 700}}>Property-ID</div>
        <div style={{fontSize: 18, color: '#fed7aa'}}>Ihrer GA4-Property</div>
      </div>
    </div>
    <div style={{fontFamily: MONO, fontSize: 62, fontWeight: 500, letterSpacing: 6, marginTop: 34}}>123456789</div>
    <Check at={checkAt} />
  </Glass>
);

