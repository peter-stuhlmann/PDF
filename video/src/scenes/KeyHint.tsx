import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {pop, tw} from '../lib/anim';
import {sceneTiming} from '../lib/timing';
import {BODY, C, MONO, SANS} from '../theme';
import {Icon} from '../ui/Icon';
import {SceneFrame} from './common';

/** Hinweis: In neueren Google-Workspace-/Cloud-Identity-Organisationen ist das Erstellen von
 *  Service-Account-Schlüsseln per Organisationsrichtlinie standardmäßig gesperrt. */

const AMBER_TEXT = '#fde68a';

const Row: React.FC<{at: number; icon: string; text: string; mono?: string}> = ({at, icon, text, mono}) => {
  const f = useCurrentFrame();
  const t = tw(f, at - 6, 24);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 26,
        opacity: t,
        transform: `translateX(${(1 - t) * 50}px)`,
        padding: '18px 28px',
        borderRadius: 22,
        background: 'rgba(255,255,255,.06)',
        border: '1px solid rgba(255,255,255,.12)',
        marginTop: 18,
      }}
    >
      <div style={{width: 60, height: 60, borderRadius: 18, background: 'rgba(245,158,11,.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
        <Icon name={icon} size={34} color={C.amber} />
      </div>
      <div>
        <div style={{fontSize: 34, fontWeight: 500, color: '#fff', lineHeight: 1.2}}>{text}</div>
        {mono && <div style={{fontFamily: MONO, fontSize: 20, color: C.slate, marginTop: 6}}>{mono}</div>}
      </div>
    </div>
  );
};

/** Vereinfachter Ausschnitt der Cloud Console: „Create new key“ gesperrt */
const BlockedMenu: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const s = pop(f, at, 13, 140);
  const err = tw(f, at + 40, 20);
  return (
    <div
      style={{
        position: 'absolute',
        left: 170,
        top: 330,
        width: 470,
        transform: `scale(${s}) rotate(${(1 - s) * -6}deg)`,
        background: '#fff',
        borderRadius: 18,
        boxShadow: '0 40px 90px rgba(0,0,0,.45)',
        padding: 28,
        fontFamily: BODY,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          border: `1px solid ${C.gLine}`,
          borderRadius: 22,
          padding: '9px 18px',
          color: C.gBlue,
          fontFamily: SANS,
          fontWeight: 500,
          fontSize: 20,
        }}
      >
        Add key <Icon name="arrow_drop_down" size={24} color={C.gBlue} />
      </div>
      <div style={{marginTop: 12, borderRadius: 10, boxShadow: '0 2px 8px rgba(60,64,67,.25)', overflow: 'hidden'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', background: '#f8f9fa'}}>
          {/* bewusst ausgegraut wie im Original (deaktiviertes Element) */}
          <span style={{fontFamily: SANS, fontSize: 21, color: '#9aa0a6'}}>Create new key</span>
          <Icon name="block" size={26} color={C.red} />
        </div>
        <div style={{padding: '16px 20px', fontFamily: SANS, fontSize: 21, color: C.gText}}>Upload existing key</div>
      </div>
      <div
        style={{
          marginTop: 18,
          display: 'flex',
          gap: 12,
          alignItems: 'flex-start',
          padding: '14px 16px',
          borderRadius: 10,
          background: '#fce8e6',
          color: '#a50e0e',
          fontSize: 18,
          lineHeight: 1.35,
          opacity: err,
        }}
      >
        <Icon name="warning" size={24} color="#c5221f" style={{marginTop: 1}} />
        Service account key creation is disabled.
      </div>
    </div>
  );
};

export const KeyHint: React.FC = () => {
  const f = useCurrentFrame();
  const {cue} = sceneTiming('keyhint');
  const head = tw(f, cue('hint') - 4, 26);
  return (
    <SceneFrame id="keyhint">
      <AbsoluteFill style={{fontFamily: SANS}}>
        <BlockedMenu at={6} />
        <div style={{position: 'absolute', left: 740, top: 200, width: 1060}}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 20px',
              borderRadius: 999,
              background: 'rgba(245,158,11,.16)',
              border: `1px solid ${C.amber}`,
              color: AMBER_TEXT,
              fontSize: 26,
              fontWeight: 700,
              opacity: head,
            }}
          >
            <Icon name="warning" size={28} color={C.amber} /> Hinweis
          </div>
          <div style={{fontSize: 60, fontWeight: 700, color: '#fff', lineHeight: 1.12, marginTop: 20, letterSpacing: -1, opacity: head, transform: `translateY(${(1 - head) * 20}px)`}}>
            „Create new key“ ausgegraut?
          </div>
          <div style={{marginTop: 22}}>
            <Row at={cue('policy')} icon="shield" text="Eine Richtlinie Ihrer Organisation sperrt Schlüssel" mono="iam.managed.disableServiceAccountKeyCreation" />
            <Row at={cue('since')} icon="schedule" text="Standard bei Organisationen ab Mai 2024" />
            <Row at={cue('admin')} icon="person" text="Ein Organisations-Admin muss sie freigeben" />
          </div>
        </div>
      </AbsoluteFill>
    </SceneFrame>
  );
};
