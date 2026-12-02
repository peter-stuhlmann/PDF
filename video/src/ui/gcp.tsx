/* Nachgebaute Google-Cloud-Console-Screens („Ghost UI“): nur relevante Elemente im Detail. */
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, SANS} from '../theme';
import {Icon} from './Icon';
import {Abs, Btn, Ghost, GhostLines, Input, Radio, Rect, Scrim, Surface, T, textWidth} from './kit';

export const PROJECT = 'My Project';
export const SA_NAME = 'ga4-reporting-bot';
export const SA_EMAIL = 'ga4-reporting-bot@my-project-123456.iam.gserviceaccount.com';

/* ------------------------------------------------------------------ Header */
export const GCP = {
  burger: {x: 36, y: 32},
  picker: {x: 226, y: 13, w: 150, h: 38} as Rect,
};

/** Kopfzeile der Cloud Console (aktueller Aufbau, helles Design) */
export const GcpHeader: React.FC<{pickerActive?: boolean}> = ({pickerActive}) => (
  <>
    <Abs x={0} y={0} w={1520} h={64} style={{background: '#fff', borderBottom: `1px solid ${C.gLine}`}} />
    <Abs x={22} y={19}>
      <Icon name="menu" size={26} color={C.gText} />
    </Abs>
    <T x={70} y={32} size={21} weight={500} font="sans" color={C.gText}>
      Google Cloud
    </T>
    {/* Projektauswahl: Pille mit Projekt-Symbol */}
    <Abs
      x={GCP.picker.x}
      y={GCP.picker.y}
      w={GCP.picker.w}
      h={GCP.picker.h}
      style={{
        border: `1px solid ${pickerActive ? C.gBlue : '#747775'}`,
        background: pickerActive ? C.gSelected : '#fff',
        borderRadius: 19,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '0 16px 0 14px',
        boxSizing: 'border-box',
      }}
    >
      <svg width={16} height={16} viewBox="0 0 16 16" style={{flexShrink: 0}}>
        <circle cx={4} cy={4} r={2.6} fill={C.gText} />
        <circle cx={12} cy={4} r={2.6} fill={C.gText} />
        <circle cx={8} cy={12} r={2.6} fill={C.gText} />
      </svg>
      <span style={{fontFamily: SANS, fontSize: 17, fontWeight: 500, color: C.gText}}>{PROJECT}</span>
    </Abs>
    {/* Suche: breit, zentriert, mit „Search“-Schaltfläche */}
    <Abs
      x={400}
      y={10}
      w={720}
      h={44}
      style={{
        background: '#f0f4f9',
        border: '1px solid #e1e3e1',
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        padding: '0 8px 0 18px',
        boxSizing: 'border-box',
      }}
    >
      <span style={{fontFamily: SANS, fontSize: 16, color: C.gText2, flex: 1}}>Search (/) for resources, docs, products, and more</span>
      <span style={{display: 'flex', alignItems: 'center', gap: 6, fontFamily: SANS, fontSize: 16, color: C.gText2, padding: '0 10px'}}>
        <Icon name="search" size={22} color={C.gText2} />
        Search
      </span>
    </Abs>
    {/* rechts: Gemini, Cloud Shell, Benachrichtigungen, Menü, Konto */}
    {(['spark', 'terminal', 'bell', 'more_vert'] as const).map((ic, i) => (
      <Abs key={ic} x={1262 + i * 46} y={20}>
        <Icon name={ic} size={24} color={C.gText2} />
      </Abs>
    ))}
    <Abs x={1452} y={14} w={36} h={36} style={{borderRadius: 18, background: '#7e57c2', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Icon name="person" size={24} color="#fff" />
    </Abs>
  </>
);

/* ------------------------------------------------------------------ Dashboard (Startseite) */
export const GcpDashboard: React.FC = () => (
  <>
    <GcpHeader />
    <T x={40} y={112} size={30} font="sans">
      Welcome
    </T>
    <GhostLines x={40} y={146} widths={[420]} />
    {[0, 1, 2].map((i) => (
      <Abs key={i} x={40 + i * 488} y={190} w={460} h={190} style={{border: `1px solid ${C.gLine}`, borderRadius: 12}}>
        <Ghost x={24} y={24} w={40} h={40} r={20} />
        <GhostLines x={24} y={88} widths={[260, 360, 220]} gap={26} />
      </Abs>
    ))}
    <Abs x={40} y={410} w={1440} h={360} style={{border: `1px solid ${C.gLine}`, borderRadius: 12}}>
      <GhostLines x={24} y={28} widths={[300]} h={14} />
      {Array.from({length: 6}).map((_, i) => (
        <React.Fragment key={i}>
          <Ghost x={24} y={80 + i * 46} w={28} h={28} r={6} />
          <Ghost x={68} y={88 + i * 46} w={220 + ((i * 97) % 260)} h={11} r={6} />
        </React.Fragment>
      ))}
    </Abs>
  </>
);

/* ------------------------------------------------------------------ Projekt-Auswahl */
export const PROJECT_DIALOG = {
  r: {x: 360, y: 110, w: 800, h: 480} as Rect,
  newProject: {x: 990, y: 132, w: 150, h: 42} as Rect,
};

export const ProjectDialog: React.FC<{o: number; newPressed?: boolean}> = ({o, newPressed}) => {
  if (o <= 0) return null;
  const r = PROJECT_DIALOG.r;
  return (
    <>
      <Scrim o={o} />
      <div style={{position: 'absolute', inset: 0, opacity: o, transform: `scale(${0.94 + 0.06 * o})`, transformOrigin: '760px 350px'}}>
        <Surface r={r} radius={12} elevation={3} />
        <T x={r.x + 32} y={r.y + 44} size={24} font="sans">
          Select a project
        </T>
        <Btn r={PROJECT_DIALOG.newProject} label="New project" variant="text" icon="add" pressed={newPressed} />
        <Abs
          x={r.x + 32}
          y={r.y + 86}
          w={r.w - 64}
          h={48}
          style={{border: `1px solid ${C.gLine}`, borderRadius: 8, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', boxSizing: 'border-box'}}
        >
          <Icon name="search" color={C.gText2} />
          <span style={{fontFamily: SANS, fontSize: 16, color: C.gText2}}>Search projects and folders</span>
        </Abs>
        {['Recent', 'Starred', 'All'].map((t, i) => (
          <React.Fragment key={t}>
            <T x={r.x + 40 + i * 110} y={r.y + 170} size={16} weight={500} font="sans" color={i === 0 ? C.gBlue : C.gText2}>
              {t}
            </T>
            {i === 0 && <Abs x={r.x + 32} y={r.y + 188} w={80} h={3} style={{background: C.gBlue, borderRadius: 2}} />}
          </React.Fragment>
        ))}
        <Abs x={r.x + 32} y={r.y + 191} w={r.w - 64} h={1} style={{background: C.gLine}} />
        <T x={r.x + 80} y={r.y + 220} size={14} weight={500} color={C.gText2}>
          Name
        </T>
        <T x={r.x + 480} y={r.y + 220} size={14} weight={500} color={C.gText2}>
          ID
        </T>
        <Abs x={r.x + 32} y={r.y + 240} w={r.w - 64} h={50} style={{background: C.gSelected, borderRadius: 4}} />
        <Abs x={r.x + 44} y={r.y + 253}>
          <Icon name="check" size={24} color={C.gBlue} />
        </Abs>
        <T x={r.x + 80} y={r.y + 265} size={17} color={C.gBlue} weight={500}>
          {PROJECT}
        </T>
        <T x={r.x + 480} y={r.y + 265} size={16} color={C.gText2}>
          my-project-123456
        </T>
        {[0, 1].map((i) => (
          <React.Fragment key={i}>
            <Ghost x={r.x + 80} y={r.y + 310 + i * 50} w={200 - i * 40} h={11} />
            <Ghost x={r.x + 480} y={r.y + 310 + i * 50} w={180} h={11} />
          </React.Fragment>
        ))}
        <Btn r={{x: r.x + r.w - 236, y: r.y + r.h - 64, w: 100, h: 40}} label="Cancel" variant="text" />
        <Btn r={{x: r.x + r.w - 124, y: r.y + r.h - 64, w: 92, h: 40}} label="Open" variant="filled" />
      </div>
    </>
  );
};

/* ------------------------------------------------------------------ Navigationsmenü (Hamburger) */
export const DRAWER = {
  apis: {x: 8, y: 220, w: 284, h: 48} as Rect,
  flyItem: (i: number) => ({x: 308, y: 228 + i * 48, w: 284, h: 48}) as Rect,
  library: {x: 308, y: 276, w: 284, h: 48} as Rect,
};
const FLY = ['Enabled APIs & services', 'Library', 'Credentials', 'OAuth consent screen', 'Page usage agreements'];

export const GcpDrawer: React.FC<{open: number; apisHover: boolean; fly: number; libraryHover?: boolean}> = ({open, apisHover, fly, libraryHover}) => {
  if (open <= 0) return null;
  const off = -320 * (1 - open);
  return (
    <>
      <Abs x={0} y={64} w={1520} h={748} style={{background: `rgba(32,33,36,${0.3 * open})`}} />
      <div style={{position: 'absolute', left: off, top: 64, width: 300, height: 748, background: '#fff', boxShadow: '4px 0 18px rgba(0,0,0,.18)'}}>
        {Array.from({length: 13}).map((_, i) => {
          const y = 12 + i * 48;
          if (i === 3)
            return (
              <Abs
                key={i}
                x={8}
                y={y}
                w={284}
                h={48}
                style={{
                  background: apisHover ? C.gSelected : 'transparent',
                  borderRadius: 24,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '0 14px',
                  boxSizing: 'border-box',
                }}
              >
                <Icon name="api" size={24} color={apisHover ? C.gBlue : C.gText2} />
                <span style={{fontFamily: SANS, fontSize: 17, fontWeight: 500, color: apisHover ? C.gBlue : C.gText, flex: 1}}>APIs &amp; Services</span>
                <Icon name="chevron_right" size={22} color={C.gText2} />
              </Abs>
            );
          return (
            <React.Fragment key={i}>
              <Ghost x={22} y={y + 14} w={22} h={22} r={6} />
              <Ghost x={62} y={y + 20} w={110 + ((i * 53) % 110)} h={10} />
            </React.Fragment>
          );
        })}
      </div>
      {fly > 0 && (
        <Surface r={{x: 300, y: 220, w: 300, h: 5 * 48 + 16}} radius={8} style={{opacity: fly, transform: `translateX(${(1 - fly) * -12}px)`}}>
          {FLY.map((label, i) => (
            <div
              key={label}
              style={{
                position: 'absolute',
                left: 8,
                top: 8 + i * 48,
                width: 284,
                height: 48,
                borderRadius: 24,
                background: i === 1 && libraryHover ? C.gSelected : 'transparent',
                display: 'flex',
                alignItems: 'center',
                padding: '0 18px',
                boxSizing: 'border-box',
                fontFamily: SANS,
                fontSize: 17,
                fontWeight: i === 1 ? 500 : 400,
                color: i === 1 && libraryHover ? C.gBlue : C.gText,
              }}
            >
              {label}
            </div>
          ))}
        </Surface>
      )}
    </>
  );
};

/* ------------------------------------------------------------------ API Library */
export const LIBRARY = {
  search: {x: 380, y: 270, w: 760, h: 56} as Rect,
  result: {x: 380, y: 384, w: 760, h: 116} as Rect,
};

const SubHeader: React.FC<{title: string; back?: boolean; x?: number}> = ({title, back = true, x = 0}) => (
  <>
    <Abs x={x} y={64} w={1520 - x} h={64} style={{borderBottom: `1px solid ${C.gLine}`, background: '#fff'}} />
    {back && (
      <Abs x={x + 22} y={84}>
        <Icon name="arrow_back" size={24} color={C.gText2} />
      </Abs>
    )}
    <T x={x + (back ? 66 : 30)} y={96} size={24} font="sans">
      {title}
    </T>
  </>
);

export const ApiGlyph: React.FC<{size: number}> = ({size}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.22,
      background: '#fef7e0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <Icon name="bar_chart" size={size * 0.62} color={C.gOrange} />
  </div>
);

export const LibraryPage: React.FC<{query: string; focused: boolean; caret: boolean; results: number; resultHover?: boolean}> = ({
  query,
  focused,
  caret,
  results,
  resultHover,
}) => {
  const f = useCurrentFrame();
  const s = LIBRARY.search;
  const r = LIBRARY.result;
  return (
    <>
      <GcpHeader />
      <SubHeader title="API Library" />
      <T x={760} y={190} w={900} align="center" size={34} font="sans">
        Welcome to the API Library
      </T>
      <T x={760} y={232} w={1000} align="center" size={17} color={C.gText2}>
        The API Library has documentation, links, and a smart search experience.
      </T>
      <Abs
        x={s.x}
        y={s.y}
        w={s.w}
        h={s.h}
        style={{
          borderRadius: 28,
          border: `${focused ? 2 : 1}px solid ${focused ? C.gBlue : C.gLine}`,
          boxShadow: focused ? '0 2px 10px rgba(26,115,232,.25)' : '0 1px 3px rgba(60,64,67,.2)',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '0 22px',
          boxSizing: 'border-box',
          background: '#fff',
        }}
      >
        <Icon name="search" size={26} color={C.gText2} />
        <span style={{fontFamily: SANS, fontSize: 20, color: query ? C.gText : C.gText2}}>{query || 'Search for APIs & Services'}</span>
        {caret && Math.floor(f / 16) % 2 === 0 && <span style={{width: 2, height: 24, background: C.gBlue, marginLeft: -12}} />}
      </Abs>
      {results <= 0 &&
        [0, 1, 2, 3].map((i) => (
          <Abs key={i} x={40 + i * 365} y={380} w={340} h={230} style={{border: `1px solid ${C.gLine}`, borderRadius: 12}}>
            <Ghost x={20} y={20} w={48} h={48} r={10} />
            <GhostLines x={20} y={92} widths={[200, 280, 240, 160]} gap={26} />
          </Abs>
        ))}
      {results > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: results, transform: `translateY(${(1 - results) * 14}px)`}}>
          <T x={r.x} y={358} size={15} color={C.gText2}>
            3 results
          </T>
          <Abs
            x={r.x}
            y={r.y}
            w={r.w}
            h={r.h}
            style={{
              border: `1px solid ${resultHover ? C.gBlue : C.gLine}`,
              borderRadius: 12,
              background: resultHover ? '#f8fbff' : '#fff',
              boxShadow: resultHover ? '0 2px 10px rgba(26,115,232,.18)' : 'none',
            }}
          >
            <Abs x={22} y={28}>
              <ApiGlyph size={60} />
            </Abs>
            <T x={104} y={36} size={21} weight={500} font="sans" color={C.gBlue}>
              Google Analytics Data API
            </T>
            <T x={104} y={64} size={15} color={C.gText2}>
              Google Enterprise API
            </T>
            <T x={104} y={90} size={16}>
              Accesses report data in Google Analytics.
            </T>
          </Abs>
          {[0, 1].map((i) => (
            <Abs key={i} x={r.x} y={r.y + 132 + i * 132} w={r.w} h={116} style={{border: `1px solid ${C.gLine}`, borderRadius: 12}}>
              <Ghost x={22} y={28} w={60} h={60} r={13} />
              <GhostLines x={104} y={30} widths={[260 - i * 40, 160, 380]} gap={27} />
            </Abs>
          ))}
        </div>
      )}
    </>
  );
};

/* ------------------------------------------------------------------ API-Produktseite */
export const PRODUCT = {
  enable: {x: 200, y: 296, w: 136, h: 46} as Rect,
};

export const ProductPage: React.FC<{state: 'idle' | 'loading' | 'enabled'; pressed?: boolean}> = ({state, pressed}) => {
  const f = useCurrentFrame();
  const e = PRODUCT.enable;
  return (
    <>
      <GcpHeader />
      <SubHeader title="Product details" />
      <Abs x={60} y={158}>
        <ApiGlyph size={112} />
      </Abs>
      <T x={200} y={176} size={36} font="sans">
        Google Analytics Data API
      </T>
      <T x={200} y={220} size={17} color={C.gText2}>
        Google Enterprise API
      </T>
      <T x={200} y={256} size={18}>
        Accesses report data in Google Analytics.
      </T>
      {state !== 'enabled' ? (
        <>
          <Btn r={e} label={state === 'loading' ? '' : 'Enable'} pressed={pressed || state === 'loading'} />
          {state === 'loading' && (
            <Abs x={e.x + e.w / 2 - 13} y={e.y + e.h / 2 - 13} w={26} h={26}>
              <svg width={26} height={26} style={{transform: `rotate(${f * 12}deg)`}}>
                <circle cx={13} cy={13} r={10} stroke="#fff" strokeWidth={3} fill="none" strokeDasharray="44 20" strokeLinecap="round" />
              </svg>
            </Abs>
          )}
          <Btn r={{x: 352, y: 296, w: 164, h: 46}} label="Try this API" variant="outlined" />
        </>
      ) : (
        <>
          <Btn r={{x: 200, y: 296, w: 136, h: 46}} label="Manage" />
          <Abs
            x={352}
            y={296}
            w={200}
            h={46}
            style={{
              borderRadius: 23,
              background: '#e6f4ea',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              fontFamily: SANS,
              fontSize: 17,
              fontWeight: 500,
              color: C.gGreen,
            }}
          >
            <Icon name="check_circle" size={22} color={C.gGreen} />
            API Enabled
          </Abs>
        </>
      )}
      <Abs x={0} y={392} w={1520} h={1} style={{background: C.gLine}} />
      {['Overview', 'Documentation', 'Support'].map((t, i) => (
        <React.Fragment key={t}>
          <T x={60 + i * 170} y={420} size={16} weight={500} font="sans" color={i === 0 ? C.gBlue : C.gText2}>
            {t}
          </T>
          {i === 0 && <Abs x={56} y={446} w={84} h={3} style={{background: C.gBlue}} />}
        </React.Fragment>
      ))}
      <Abs x={0} y={449} w={1520} h={1} style={{background: C.gLine}} />
      <GhostLines x={60} y={490} widths={[680, 720, 640, 700, 520]} gap={30} />
      <Abs x={900} y={480} w={560} h={240} style={{border: `1px solid ${C.gLine}`, borderRadius: 12}}>
        <GhostLines x={24} y={28} widths={[180, 360, 320, 280, 340]} gap={36} />
      </Abs>
    </>
  );
};

/* ------------------------------------------------------------------ APIs & Services: Seitenleiste */
export const APIS_NAV = {
  item: (i: number) => ({x: 8, y: 136 + i * 48, w: 264, h: 44}) as Rect,
};
const NAV_ITEMS = ['Enabled APIs & services', 'Library', 'Credentials', 'OAuth consent screen', 'Page usage agreements'];

export const ApisNav: React.FC<{active: number}> = ({active}) => (
  <>
    <Abs x={0} y={64} w={280} h={748} style={{borderRight: `1px solid ${C.gLine}`, background: '#fff'}} />
    <Abs x={20} y={84}>
      <Icon name="api" size={26} color={C.gText2} />
    </Abs>
    <T x={58} y={97} size={20} font="sans">
      APIs &amp; Services
    </T>
    {NAV_ITEMS.map((label, i) => {
      const r = APIS_NAV.item(i);
      const on = i === active;
      return (
        <Abs
          key={label}
          x={r.x}
          y={r.y}
          w={r.w}
          h={r.h}
          style={{
            borderRadius: 22,
            background: on ? C.gSelected : 'transparent',
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            boxSizing: 'border-box',
            fontFamily: SANS,
            fontSize: 16,
            fontWeight: on ? 500 : 400,
            color: on ? '#0b57d0' : C.gText,
          }}
        >
          {label}
        </Abs>
      );
    })}
  </>
);

export const EnabledApisPage: React.FC = () => (
  <>
    <GcpHeader />
    <ApisNav active={0} />
    <T x={310} y={96} size={24} font="sans">
      Enabled APIs &amp; services
    </T>
    <Abs x={280} y={127} w={1240} h={1} style={{background: C.gLine}} />
    <Abs x={310} y={160} w={1180} h={260} style={{border: `1px solid ${C.gLine}`, borderRadius: 12}}>
      <svg width={1180} height={260}>
        <polyline
          points="20,200 120,170 220,185 320,140 420,150 520,110 620,130 720,90 820,120 920,80 1020,95 1160,60"
          fill="none"
          stroke="#c6dafc"
          strokeWidth={4}
        />
      </svg>
    </Abs>
    {Array.from({length: 5}).map((_, i) => (
      <React.Fragment key={i}>
        <Ghost x={310} y={460 + i * 52} w={300 - i * 20} h={11} />
        <Ghost x={760} y={460 + i * 52} w={120} h={11} />
        <Ghost x={1000} y={460 + i * 52} w={90} h={11} />
      </React.Fragment>
    ))}
  </>
);

/* ------------------------------------------------------------------ Credentials */
export const CREDS = {
  create: {x: 470, y: 76, w: 230, h: 40} as Rect,
  menu: {x: 470, y: 122, w: 440, h: 288} as Rect,
  menuItem: (i: number) => ({x: 470, y: 130 + i * 68, w: 440, h: 68}) as Rect,
  saRow: {x: 304, y: 552, w: 1190, h: 52} as Rect,
  saEmail: {x: 320, y: 578},
};

export const CredentialsPage: React.FC<{hasSA: boolean; createPressed?: boolean; rowHover?: boolean; flash?: number}> = ({
  hasSA,
  createPressed,
  rowHover,
  flash = 0,
}) => {
  const section = (y: number, title: string, empty: string, cols: string[]) => (
    <>
      <T x={310} y={y} size={18} weight={500} font="sans">
        {title}
      </T>
      <Abs x={304} y={y + 22} w={1190} h={40} style={{background: C.gBg, borderTop: `1px solid ${C.gLine}`, borderBottom: `1px solid ${C.gLine}`}} />
      {cols.map((c, i) => (
        <T key={c} x={[320, 1000, 1400][i]} y={y + 42} size={14} weight={500} color={C.gText2}>
          {c}
        </T>
      ))}
      {empty && (
        <T x={320} y={y + 88} size={15} color={C.gText2}>
          {empty}
        </T>
      )}
    </>
  );
  const ew = textWidth(SA_EMAIL, 16);
  return (
    <>
      <GcpHeader />
      <ApisNav active={2} />
      <T x={310} y={96} size={24} font="sans">
        Credentials
      </T>
      <Btn r={CREDS.create} label="Create credentials" variant="text" icon="add" pressed={createPressed} />
      <T x={728} y={96} size={17} weight={500} font="sans" color="#bdc1c6">
        Delete
      </T>
      <Abs x={280} y={127} w={1240} h={1} style={{background: C.gLine}} />
      <T x={310} y={160} size={16} color={C.gText2}>
        Create credentials to access your enabled APIs.
      </T>
      {section(210, 'API Keys', 'No API keys to display', ['Name', 'Creation date', 'Actions'])}
      {section(350, 'OAuth 2.0 Client IDs', 'No OAuth clients to display', ['Name', 'Creation date', 'Actions'])}
      {section(490, 'Service Accounts', hasSA ? '' : 'No service accounts to display', ['Email', 'Name', 'Actions'])}
      {hasSA && (
        <>
          <Abs
            x={CREDS.saRow.x}
            y={CREDS.saRow.y}
            w={CREDS.saRow.w}
            h={CREDS.saRow.h}
            style={{background: rowHover ? '#f1f6fe' : `rgba(16,185,129,${0.14 * flash})`, borderBottom: `1px solid ${C.gLine}`}}
          />
          <T x={CREDS.saEmail.x} y={CREDS.saEmail.y} size={16} color={C.gBlue} style={{textDecoration: rowHover ? 'underline' : 'none'}}>
            {SA_EMAIL}
          </T>
          <T x={1000} y={578} size={16}>
            {SA_NAME}
          </T>
          <Abs x={1400} y={566}>
            <Icon name="edit" size={22} color={C.gText2} />
          </Abs>
          <Abs x={1440} y={566}>
            <Icon name="delete" size={22} color={C.gText2} />
          </Abs>
          <Abs x={CREDS.saEmail.x} y={CREDS.saEmail.y + 13} w={ew} h={0} />
        </>
      )}
    </>
  );
};

const MENU = [
  ['API key', 'Identifies your project using a simple API key to check quota and access'],
  ['OAuth client ID', "Requests user consent so your app can access the user's data"],
  ['Service account', 'Enables server-to-server, app-level authentication using robot accounts'],
  ['Help me choose', 'Asks a few questions to help you decide which type of credential to use'],
];

export const CreateMenu: React.FC<{o: number; hover?: number}> = ({o, hover = -1}) =>
  o > 0 ? (
    <Surface r={CREDS.menu} radius={8} style={{opacity: o, transform: `translateY(${(1 - o) * -10}px)`}}>
      {MENU.map(([t, d], i) => (
        <div
          key={t}
          style={{
            position: 'absolute',
            left: 0,
            top: 8 + i * 68,
            width: CREDS.menu.w,
            height: 68,
            background: hover === i ? C.gSelected : 'transparent',
            padding: '12px 20px',
            boxSizing: 'border-box',
          }}
        >
          <div style={{fontFamily: SANS, fontSize: 17, fontWeight: 500, color: hover === i ? '#0b57d0' : C.gText}}>{t}</div>
          <div style={{fontFamily: SANS, fontSize: 13, color: C.gText2, marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{d}</div>
        </div>
      ))}
    </Surface>
  ) : null;

/* ------------------------------------------------------------------ Create service account */
export type SaFormState = 'details' | 'perm' | 'principals';
export const SAFORM = {
  name: {x: 240, y: 190, w: 620, h: 56} as Rect,
  id: {x: 240, y: 270, w: 620, h: 56} as Rect,
  cac: {x: 240, y: 456, w: 220, h: 44} as Rect,
  cont: {x: 240, y: 346, w: 130, h: 44} as Rect,
  done: (s: SaFormState) => ({x: 200, y: s === 'details' ? 650 : s === 'perm' ? 490 : 470, w: 96, h: 44}) as Rect,
};

const StepHead: React.FC<{y: number; n: number; title: string; state: 'active' | 'done' | 'todo'; summary?: string}> = ({y, n, title, state, summary}) => (
  <>
    <Abs
      x={200}
      y={y - 15}
      w={30}
      h={30}
      style={{
        borderRadius: 15,
        background: state === 'todo' ? '#9aa0a6' : C.gBlue,
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: SANS,
        fontSize: 15,
        fontWeight: 700,
      }}
    >
      {state === 'done' ? <Icon name="check" size={20} color="#fff" /> : n}
    </Abs>
    <T x={244} y={y} size={19} weight={state === 'active' ? 500 : 400} font="sans" color={state === 'todo' ? C.gText2 : C.gText}>
      {title}
    </T>
    {summary && (
      <T x={244 + textWidth(title, 19, 400, 'sans') + 16} y={y} size={16} color={C.gText2}>
        {summary}
      </T>
    )}
  </>
);

export const CreateSaPage: React.FC<{
  state: SaFormState;
  name: string;
  nameFocus: boolean;
  idValue: string;
  idGlow: number;
  pressed?: 'cac' | 'cont' | 'done' | null;
}> = ({state, name, nameFocus, idValue, idGlow, pressed}) => {
  const email = idValue ? `${idValue}@my-project-123456.iam.gserviceaccount.com` : '';
  return (
    <>
      <GcpHeader />
      <SubHeader title="Create service account" />
      {state === 'details' && (
        <>
          <StepHead y={160} n={1} title="Service account details" state="active" />
          <Input r={SAFORM.name} label="Service account name" value={name} focused={nameFocus} caret={nameFocus} />
          <div style={{position: 'absolute', inset: 0}}>
            <Input
              r={SAFORM.id}
              label="Service account ID *"
              value={idValue}
              focused={idGlow > 0.05}
              helper={
                email ? (
                  <span>
                    Email address: <span style={{color: C.gText}}>{email}</span>
                  </span>
                ) : (
                  ' '
                )
              }
            />
          </div>
          <Input r={{x: 240, y: 376, w: 620, h: 56}} label="Service account description" />
          <Btn r={SAFORM.cac} label="Create and continue" pressed={pressed === 'cac'} />
          <Abs x={214} y={176} w={2} h={350} style={{background: C.gLine}} />
          <StepHead y={540} n={2} title="Permissions (optional)" state="todo" />
          <StepHead y={590} n={3} title="Principals with access (optional)" state="todo" />
        </>
      )}
      {state === 'perm' && (
        <>
          <StepHead y={160} n={1} title="Service account details" state="done" summary={SA_NAME} />
          <StepHead y={214} n={2} title="Permissions (optional)" state="active" />
          <Input r={{x: 240, y: 270, w: 620, h: 56}} label="Select a role" trailing="arrow_drop_down" />
          <Btn r={SAFORM.cont} label="Continue" pressed={pressed === 'cont'} />
          <StepHead y={430} n={3} title="Principals with access (optional)" state="todo" />
        </>
      )}
      {state === 'principals' && (
        <>
          <StepHead y={160} n={1} title="Service account details" state="done" summary={SA_NAME} />
          <StepHead y={214} n={2} title="Permissions (optional)" state="done" />
          <StepHead y={268} n={3} title="Principals with access (optional)" state="active" />
          <Input r={{x: 240, y: 306, w: 620, h: 56}} label="Service account users role" />
          <Input r={{x: 240, y: 380, w: 620, h: 56}} label="Service account admins role" />
        </>
      )}
      <Btn r={SAFORM.done(state)} label="Done" variant={state === 'principals' ? 'filled' : 'outlined'} pressed={pressed === 'done'} />
      <Btn r={{...SAFORM.done(state), x: 310, w: 100}} label="Cancel" variant="text" />
    </>
  );
};

/* ------------------------------------------------------------------ Service-Account-Details */
export const SA_TABS = [
  {label: 'Details', cx: 76},
  {label: 'Permissions', cx: 202},
  {label: 'Keys', cx: 318},
  {label: 'Metrics', cx: 400},
  {label: 'Logs', cx: 484},
];
export const SADETAIL = {
  keysTab: {x: 290, y: 134, w: 56, h: 40} as Rect,
  emailY: 452,
  addKey: {x: 40, y: 300, w: 150, h: 44} as Rect,
  menu: {x: 40, y: 350, w: 280, h: 112} as Rect,
  createNew: {x: 40, y: 358, w: 280, h: 48} as Rect,
  modal: {x: 450, y: 140, w: 620, h: 450} as Rect,
  json: {x: 494, y: 372},
  create: {x: 950, y: 520, w: 100, h: 44} as Rect,
};
export const copyIconPos = () => ({x: 40 + textWidth(SA_EMAIL, 18) + 30, y: SADETAIL.emailY});

export const SaDetailPage: React.FC<{
  tab: 'details' | 'keys';
  addMenu?: number;
  modal?: number;
  jsonOn?: boolean;
  pressed?: string | null;
  keyRow?: number;
  copied?: number;
  menuHover?: boolean;
}> = ({tab, addMenu = 0, modal = 0, jsonOn = true, pressed, keyRow = 0, copied = 0, menuHover}) => {
  const m = SADETAIL.modal;
  const cp = copyIconPos();
  return (
    <>
      <GcpHeader />
      <SubHeader title={SA_NAME} />
      {SA_TABS.map((t) => {
        const on = (tab === 'keys' && t.label === 'Keys') || (tab === 'details' && t.label === 'Details');
        const w = textWidth(t.label, 16, 500, 'sans');
        return (
          <React.Fragment key={t.label}>
            <T x={t.cx} y={156} w={w + 4} align="center" size={16} weight={500} font="sans" color={on ? C.gBlue : C.gText2}>
              {t.label}
            </T>
            {on && <Abs x={t.cx - w / 2 - 6} y={177} w={w + 12} h={3} style={{background: C.gBlue, borderRadius: '3px 3px 0 0'}} />}
          </React.Fragment>
        );
      })}
      <Abs x={0} y={180} w={1520} h={1} style={{background: C.gLine}} />
      {tab === 'details' && (
        <>
          <T x={40} y={222} size={20} font="sans">
            Service account details
          </T>
          <Input r={{x: 40, y: 256, w: 620, h: 56}} label="Name" value={SA_NAME} />
          <Input r={{x: 40, y: 332, w: 620, h: 56}} label="Description" />
          <T x={40} y={420} size={15} weight={500} color={C.gText2}>
            Email
          </T>
          <T x={40} y={SADETAIL.emailY} size={18}>
            {SA_EMAIL}
          </T>
          <Abs x={cp.x - 12} y={cp.y - 12}>
            <Icon name="copy" size={24} color={pressed === 'copy' ? C.gBlue : C.gText2} />
          </Abs>
          {copied > 0 && (
            <div
              style={{
                position: 'absolute',
                left: cp.x,
                top: cp.y - 44,
                transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * copied})`,
                opacity: copied,
                background: '#303134',
                color: '#fff',
                fontFamily: SANS,
                fontSize: 15,
                padding: '6px 12px',
                borderRadius: 6,
                whiteSpace: 'nowrap',
              }}
            >
              Copied to clipboard
            </div>
          )}
          <T x={40} y={510} size={15} weight={500} color={C.gText2}>
            Unique ID
          </T>
          <Ghost x={40} y={534} w={220} h={11} />
          <GhostLines x={40} y={600} widths={[520, 460, 380]} gap={30} />
        </>
      )}
      {tab === 'keys' && (
        <>
          <T x={40} y={222} size={20} font="sans">
            Keys
          </T>
          <T x={40} y={258} size={16} color={C.gText2}>
            Add a new key pair or upload a public key certificate from an existing key pair.
          </T>
          <Btn r={SADETAIL.addKey} label="Add key" variant="outlined" trailing="arrow_drop_down" pressed={pressed === 'add'} />
          <Abs x={40} y={372} w={1440} h={44} style={{background: C.gBg, borderTop: `1px solid ${C.gLine}`, borderBottom: `1px solid ${C.gLine}`}} />
          {['Type', 'Status', 'Key', 'Key creation date', 'Key expiration date'].map((c, i) => (
            <T key={c} x={60 + i * 260} y={394} size={14} weight={500} color={C.gText2}>
              {c}
            </T>
          ))}
          {keyRow <= 0 ? (
            <T x={60} y={446} size={15} color={C.gText2}>
              No rows to display
            </T>
          ) : (
            <div style={{position: 'absolute', inset: 0, opacity: keyRow}}>
              <Abs x={40} y={416} w={1440} h={56} style={{background: `rgba(16,185,129,${0.12 * keyRow})`, borderBottom: `1px solid ${C.gLine}`}} />
              <Abs x={60} y={432}>
                <Icon name="key" size={24} color={C.gText2} />
              </Abs>
              <Abs x={320} y={432}>
                <Icon name="check_circle" size={22} color={C.gGreen} />
              </Abs>
              <T x={350} y={444} size={16}>
                Active
              </T>
              <T x={580} y={444} size={16} font="sans">
                1a2b3c4d5e6f…
              </T>
              <Ghost x={840} y={439} w={130} h={11} />
              <Ghost x={1100} y={439} w={130} h={11} />
            </div>
          )}
          {addMenu > 0 && (
            <Surface r={SADETAIL.menu} radius={8} style={{opacity: addMenu, transform: `translateY(${(1 - addMenu) * -8}px)`}}>
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 8,
                  width: 280,
                  height: 48,
                  background: menuHover ? C.gSelected : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 20px',
                  fontFamily: SANS,
                  fontSize: 17,
                  color: menuHover ? '#0b57d0' : C.gText,
                  boxSizing: 'border-box',
                }}
              >
                Create new key
              </div>
              <div style={{position: 'absolute', left: 20, top: 56, height: 48, display: 'flex', alignItems: 'center', fontFamily: SANS, fontSize: 17, color: C.gText}}>
                Upload existing key
              </div>
            </Surface>
          )}
          {modal > 0 && (
            <>
              <Scrim o={modal} />
              <div style={{position: 'absolute', inset: 0, opacity: modal, transform: `scale(${0.94 + 0.06 * modal})`, transformOrigin: '760px 360px'}}>
                <Surface r={m} radius={12} elevation={3} />
                <T x={m.x + 32} y={m.y + 46} size={22} font="sans">
                  Create private key for "{SA_NAME}"
                </T>
                <div
                  style={{
                    position: 'absolute',
                    left: m.x + 32,
                    top: m.y + 80,
                    width: m.w - 64,
                    fontFamily: SANS,
                    fontSize: 16,
                    lineHeight: 1.45,
                    color: C.gText2,
                  }}
                >
                  Downloads a file that contains the private key. Store the file securely because this key can't be recovered if lost.
                </div>
                <T x={m.x + 32} y={m.y + 180} size={16} weight={500} font="sans">
                  Key type
                </T>
                <Radio x={SADETAIL.json.x} y={SADETAIL.json.y} on={jsonOn} />
                <T x={m.x + 76} y={SADETAIL.json.y - 8} size={18} font="sans">
                  JSON
                </T>
                <T x={m.x + 76} y={SADETAIL.json.y + 16} size={14} color={C.gText2}>
                  Recommended
                </T>
                <Radio x={SADETAIL.json.x} y={SADETAIL.json.y + 66} on={!jsonOn} />
                <T x={m.x + 76} y={SADETAIL.json.y + 58} size={18} font="sans">
                  P12
                </T>
                <T x={m.x + 76} y={SADETAIL.json.y + 82} size={14} color={C.gText2}>
                  For backward compatibility with code using the P12 format
                </T>
                <Btn r={{x: 830, y: 520, w: 108, h: 44}} label="Cancel" variant="text" />
                <Btn r={SADETAIL.create} label="Create" pressed={pressed === 'create'} />
              </div>
            </>
          )}
        </>
      )}
    </>
  );
};
