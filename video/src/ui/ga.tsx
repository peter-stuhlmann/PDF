/* Nachgebaute Google-Analytics-4-Screens („Ghost UI“). */
import React from 'react';
import {C, SANS} from '../theme';
import {Icon} from './Icon';
import {Abs, Btn, Ghost, GhostLines, Input, Radio, Rect, Surface, T, textWidth} from './kit';
import {SA_EMAIL} from './gcp';

export const PROPERTY_ID = '123456789';

export const GA = {
  propPicker: {x: 196, y: 8, w: 290, h: 50} as Rect,
  admin: {x: 40, y: 768},
  nav: (key: keyof typeof NAV_Y) => ({x: 92, y: NAV_Y[key] - 20, w: 316, h: 40}) as Rect,
  plus: {x: 1460, y: 112},
  addUsers: {x: 1250, y: 146, w: 230, h: 48} as Rect,
  email: {x: 760, y: 124, w: 720, h: 56} as Rect,
  role: (i: number) => ({x: 760, y: 312 + i * 50, w: 520, h: 48}) as Rect,
  addBtn: {x: 1396, y: 12, w: 96, h: 42} as Rect,
  pid: {x: 1240, y: 92, w: 240, h: 60} as Rect,
};

/* ------------------------------------------------------------------ Header + Leiste */
export const GaHeader: React.FC<{propActive?: boolean}> = ({propActive}) => (
  <>
    <Abs x={0} y={0} w={1520} h={64} style={{background: '#fff', borderBottom: `1px solid ${C.gLine}`}} />
    <Abs x={22} y={16} w={32} h={32} style={{display: 'flex', alignItems: 'flex-end', gap: 3, padding: '4px 3px', boxSizing: 'border-box'}}>
      {[10, 17, 24].map((h, i) => (
        <div key={i} style={{width: 7, height: h, borderRadius: 4, background: i === 2 ? C.gOrange : '#e37400'}} />
      ))}
    </Abs>
    <T x={64} y={32} size={22} font="sans" color={C.gText2}>
      Analytics
    </T>
    <Abs
      x={GA.propPicker.x}
      y={GA.propPicker.y}
      w={GA.propPicker.w}
      h={GA.propPicker.h}
      style={{borderRadius: 8, background: propActive ? C.gSelected : 'transparent', padding: '6px 12px', boxSizing: 'border-box'}}
    >
      <div style={{fontFamily: SANS, fontSize: 13, color: C.gText2}}>All accounts › My Account</div>
      <div style={{fontFamily: SANS, fontSize: 18, color: C.gText, display: 'flex', alignItems: 'center', gap: 2, fontWeight: 500}}>
        My Property <Icon name="arrow_drop_down" size={22} color={C.gText2} />
      </div>
    </Abs>
    <Abs
      x={560}
      y={10}
      w={640}
      h={44}
      style={{background: C.gGhost2, borderRadius: 22, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', boxSizing: 'border-box'}}
    >
      <Icon name="search" color={C.gText2} />
      <span style={{fontFamily: SANS, fontSize: 16, color: C.gText2}}>Try searching "how to set up a property"</span>
    </Abs>
    {[1300, 1350, 1400].map((x) => (
      <Ghost key={x} x={x} y={20} w={24} h={24} r={12} />
    ))}
    <Abs x={1448} y={14} w={36} h={36} style={{borderRadius: 18, background: '#7e57c2', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Icon name="person" size={24} color="#fff" />
    </Abs>
  </>
);

export const GaRail: React.FC<{active: 'home' | 'admin'; adminHover?: boolean}> = ({active, adminHover}) => (
  <>
    <Abs x={0} y={64} w={80} h={748} style={{background: '#fff', borderRight: `1px solid ${C.gLine}`}} />
    {(['home', 'bar_chart', 'explore', 'radio_on'] as const).map((ic, i) => (
      <Abs
        key={ic}
        x={16}
        y={94 + i * 60}
        w={48}
        h={32}
        style={{borderRadius: 16, background: i === 0 && active === 'home' ? C.gSelected : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'}}
      >
        <Icon name={ic} size={24} color={i === 0 && active === 'home' ? '#0b57d0' : C.gText2} />
      </Abs>
    ))}
    <Abs
      x={16}
      y={GA.admin.y - 16}
      w={48}
      h={32}
      style={{
        borderRadius: 16,
        background: active === 'admin' || adminHover ? C.gSelected : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon name="settings" size={26} color={active === 'admin' || adminHover ? '#0b57d0' : C.gText2} />
    </Abs>
    {adminHover && (
      <Abs x={76} y={GA.admin.y - 16} style={{background: '#3c4043', color: '#fff', fontFamily: SANS, fontSize: 15, padding: '6px 12px', borderRadius: 6}}>
        Admin
      </Abs>
    )}
  </>
);

/* ------------------------------------------------------------------ Startseite */
export const GaHome: React.FC<{adminHover?: boolean}> = ({adminHover}) => (
  <>
    <GaHeader />
    <T x={120} y={112} size={28} font="sans">
      Home
    </T>
    <Abs x={120} y={150} w={900} h={330} style={{border: `1px solid ${C.gLine}`, borderRadius: 12}}>
      <div style={{display: 'flex', gap: 40, padding: 24}}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i}>
            <div style={{width: 90, height: 10, borderRadius: 5, background: C.gGhost}} />
            <div style={{width: 60, height: 22, borderRadius: 6, background: C.gGhost, marginTop: 10}} />
          </div>
        ))}
      </div>
      <svg width={900} height={330} style={{position: 'absolute', left: 0, top: 0}}>
        <polyline
          points="30,280 110,250 190,262 270,214 350,226 430,180 510,200 590,160 670,176 750,130 870,118"
          fill="none"
          stroke="#c6dafc"
          strokeWidth={4}
        />
      </svg>
    </Abs>
    <Abs x={1040} y={150} w={440} h={330} style={{border: `1px solid ${C.gLine}`, borderRadius: 12}}>
      <GhostLines x={24} y={28} widths={[200, 320, 280, 300, 240, 260]} gap={44} />
    </Abs>
    {[0, 1, 2].map((i) => (
      <Abs key={i} x={120 + i * 460} y={510} w={440} h={260} style={{border: `1px solid ${C.gLine}`, borderRadius: 12}}>
        <GhostLines x={24} y={28} widths={[180, 340, 300, 260]} gap={40} />
      </Abs>
    ))}
    <GaRail active="home" adminHover={adminHover} />
  </>
);

/* ------------------------------------------------------------------ Admin-Navigation */
const NAV_Y = {
  accountDetails: 146,
  accountHistory: 190,
  accountAccess: 234,
  filters: 278,
  propertyDetails: 418,
  propertyAccess: 462,
  propertyHistory: 506,
};

export const GaAdminNav: React.FC<{active?: keyof typeof NAV_Y | null; hover?: keyof typeof NAV_Y | null}> = ({active, hover}) => {
  const item = (key: keyof typeof NAV_Y, label: string, indent = 0) => {
    const r = GA.nav(key);
    const on = active === key;
    const hv = hover === key && !on;
    return (
      <Abs
        key={key}
        x={r.x}
        y={r.y}
        w={r.w}
        h={r.h}
        style={{
          borderRadius: 20,
          background: on ? C.gSelected : hv ? '#f1f3f4' : 'transparent',
          display: 'flex',
          alignItems: 'center',
          padding: `0 ${16}px 0 ${16 + indent}px`,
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
  };
  return (
    <>
      <Abs x={80} y={64} w={340} h={748} style={{background: '#fff', borderRight: `1px solid ${C.gLine}`}} />
      <T x={108} y={104} size={15} weight={500} font="sans" color={C.gText2}>
        Account settings
      </T>
      {item('accountDetails', 'Account details')}
      {item('accountHistory', 'Account change history')}
      {item('accountAccess', 'Account access management')}
      {item('filters', 'All filters')}
      <T x={108} y={334} size={15} weight={500} font="sans" color={C.gText2}>
        Property settings
      </T>
      <Abs x={100} y={358} style={{display: 'flex', alignItems: 'center', gap: 6}}>
        <Icon name="expand_more" size={22} color={C.gText2} />
        <span style={{fontFamily: SANS, fontSize: 16, fontWeight: 500, color: C.gText}}>Property</span>
      </Abs>
      {item('propertyDetails', 'Property details', 22)}
      {item('propertyAccess', 'Property access management', 22)}
      {item('propertyHistory', 'Property change history', 22)}
      {['Data collection and modification', 'Data display', 'Product links'].map((t, i) => (
        <Abs key={t} x={100} y={548 + i * 44} style={{display: 'flex', alignItems: 'center', gap: 6}}>
          <Icon name="chevron_right" size={22} color={C.gText2} />
          <span style={{fontFamily: SANS, fontSize: 16, color: C.gText}}>{t}</span>
        </Abs>
      ))}
    </>
  );
};

export const GaAdminOverview: React.FC<{propActive?: boolean; hover?: keyof typeof NAV_Y | null}> = ({propActive, hover}) => (
  <>
    <GaHeader propActive={propActive} />
    <GaAdminNav hover={hover} />
    <T x={460} y={112} size={28} font="sans">
      Admin
    </T>
    {[0, 1].map((i) => (
      <Abs key={i} x={460 + i * 520} y={156} w={500} h={200} style={{border: `1px solid ${C.gLine}`, borderRadius: 12}}>
        <GhostLines x={24} y={28} widths={[160, 380, 320]} gap={34} />
        <Ghost x={24} y={140} w={120} h={36} r={18} />
      </Abs>
    ))}
    <Abs x={460} y={380} w={1020} h={380} style={{border: `1px solid ${C.gLine}`, borderRadius: 12}}>
      <GhostLines x={24} y={28} widths={[220, 600, 560, 640, 520, 580, 480]} gap={44} />
    </Abs>
    <GaRail active="admin" />
  </>
);

/* ------------------------------------------------------------------ Property access management */
export const GaAccessPage: React.FC<{
  menu: number;
  plusPressed?: boolean;
  addHover?: boolean;
  newRow: number;
}> = ({menu, plusPressed, addHover, newRow}) => {
  const rowsY = 268;
  const shift = newRow * 54;
  return (
    <>
      <GaHeader />
      <GaAdminNav active="propertyAccess" />
      <T x={460} y={112} size={26} font="sans">
        Property access management
      </T>
      <Abs
        x={GA.plus.x - 24}
        y={GA.plus.y - 24}
        w={48}
        h={48}
        style={{
          borderRadius: 24,
          background: plusPressed ? C.gBlueDark : C.gBlue,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 6px rgba(26,115,232,.4)',
        }}
      >
        <Icon name="add" size={30} color="#fff" />
      </Abs>
      <Abs x={460} y={156} w={480} h={44} style={{border: `1px solid ${C.gLine}`, borderRadius: 22, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', boxSizing: 'border-box'}}>
        <Icon name="search" color={C.gText2} />
        <span style={{fontFamily: SANS, fontSize: 15, color: C.gText2}}>Search</span>
      </Abs>
      <Abs x={440} y={222} w={1060} h={44} style={{background: C.gBg, borderTop: `1px solid ${C.gLine}`, borderBottom: `1px solid ${C.gLine}`}} />
      {['Name', 'Email', 'Direct roles and data restrictions'].map((c, i) => (
        <T key={c} x={[510, 760, 1180][i]} y={244} size={14} weight={500} color={C.gText2}>
          {c}
        </T>
      ))}
      {newRow > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: newRow}}>
          <Abs x={440} y={rowsY} w={1060} h={54} style={{background: 'rgba(16,185,129,.12)', borderBottom: `1px solid ${C.gLine}`}} />
          <Abs x={462} y={rowsY + 11} w={32} h={32} style={{borderRadius: 16, background: '#e37400', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Icon name="person" size={22} color="#fff" />
          </Abs>
          <T x={510} y={rowsY + 27} size={15} color={C.gText2}>
            –
          </T>
          <T x={760} y={rowsY + 27} size={15}>
            {SA_EMAIL.slice(0, 38)}…
          </T>
          <T x={1180} y={rowsY + 27} size={15} weight={500}>
            Viewer
          </T>
        </div>
      )}
      {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
          <Abs x={440} y={rowsY + shift + i * 54} w={1060} h={54} style={{borderBottom: `1px solid ${C.gLine}`}} />
          <Ghost x={462} y={rowsY + shift + i * 54 + 11} w={32} h={32} r={16} />
          <Ghost x={510} y={rowsY + shift + i * 54 + 22} w={140 - i * 20} h={11} />
          <Ghost x={760} y={rowsY + shift + i * 54 + 22} w={260 - i * 30} h={11} />
          <Ghost x={1180} y={rowsY + shift + i * 54 + 22} w={110} h={11} />
        </React.Fragment>
      ))}
      {menu > 0 && (
        <Surface r={{x: 1250, y: 140, w: 230, h: 112}} radius={8} style={{opacity: menu, transform: `translateY(${(1 - menu) * -8}px)`}}>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 6,
              width: 230,
              height: 48,
              background: addHover ? C.gSelected : 'transparent',
              display: 'flex',
              alignItems: 'center',
              padding: '0 20px',
              boxSizing: 'border-box',
              fontFamily: SANS,
              fontSize: 17,
              color: addHover ? '#0b57d0' : C.gText,
            }}
          >
            Add users
          </div>
          <div style={{position: 'absolute', left: 20, top: 54, height: 48, display: 'flex', alignItems: 'center', fontFamily: SANS, fontSize: 17, color: C.gText}}>
            Add user groups
          </div>
        </Surface>
      )}
      <GaRail active="admin" />
    </>
  );
};

/* ------------------------------------------------------------------ Panel „Add roles and data restrictions“ */
const ROLES: Array<[string, string]> = [
  ['Administrator', 'Full control, including user management'],
  ['Editor', 'Edit all data and settings, no user management'],
  ['Marketer', 'Edit audiences, conversions and attribution'],
  ['Analyst', 'Create and edit shared assets'],
  ['Viewer', 'See report data and settings'],
  ['None', 'No role assigned'],
];

export const GaAddPanel: React.FC<{
  slide: number;
  email: string;
  focused: boolean;
  role: number;
  addPressed?: boolean;
  keycap?: number;
}> = ({slide, email, focused, role, addPressed, keycap = 0}) => {
  if (slide <= 0) return null;
  return (
    <>
      <Abs x={0} y={0} w={1520} h={812} style={{background: `rgba(32,33,36,${0.4 * slide})`}} />
      <div style={{position: 'absolute', top: 0, bottom: 0, width: 1520, left: Math.round((1 - slide) * 820)}}>
        <Abs x={720} y={0} w={800} h={812} style={{background: '#fff', boxShadow: '-8px 0 30px rgba(0,0,0,.25)'}} />
        <Abs x={736} y={20}>
          <Icon name="close" size={26} color={C.gText2} />
        </Abs>
        <T x={784} y={33} size={22} font="sans">
          Add roles and data restrictions
        </T>
        <Btn r={GA.addBtn} label="Add" pressed={addPressed} />
        <Abs x={720} y={64} w={800} h={1} style={{background: C.gLine}} />
        <T x={760} y={100} size={16} weight={500} font="sans">
          Email addresses
        </T>
        <Input r={GA.email} label="Enter email addresses" value={email} focused={focused} caret={focused && !email} size={16} />
        {keycap > 0 && (
          <Abs
            x={GA.email.x + GA.email.w - 150}
            y={GA.email.y + 10}
            style={{
              opacity: keycap,
              transform: `scale(${0.8 + 0.2 * keycap})`,
              display: 'flex',
              gap: 6,
              alignItems: 'center',
              fontFamily: SANS,
              fontSize: 16,
              fontWeight: 700,
              color: C.gText,
            }}
          >
            {['Strg', 'V'].map((k, i) => (
              <React.Fragment key={k}>
                {i > 0 && <span style={{color: C.gText2}}>+</span>}
                <span style={{border: `1px solid ${C.gLine}`, borderBottomWidth: 3, borderRadius: 6, padding: '4px 10px', background: C.gBg}}>{k}</span>
              </React.Fragment>
            ))}
          </Abs>
        )}
        <Abs x={772} y={196}>
          <Icon name="check_box_blank" size={24} color={C.gText2} />
        </Abs>
        <T x={808} y={208} size={16}>
          Notify new users by email
        </T>
        <T x={760} y={262} size={18} weight={500} font="sans">
          Direct roles and data restrictions
        </T>
        <T x={760} y={290} size={14} color={C.gText2}>
          Standard roles
        </T>
        {ROLES.map(([name, desc], i) => {
          const r = GA.role(i);
          return (
            <React.Fragment key={name}>
              <Radio x={r.x + 16} y={r.y + r.h / 2} on={role === i} />
              <T x={r.x + 44} y={r.y + 14} size={17} font="sans" weight={role === i ? 500 : 400}>
                {name}
              </T>
              <T x={r.x + 44} y={r.y + 36} size={13} color={C.gText2}>
                {desc}
              </T>
            </React.Fragment>
          );
        })}
        <T x={760} y={640} size={18} weight={500} font="sans">
          Data restrictions (GA4 properties only)
        </T>
        <GhostLines x={760} y={670} widths={[420, 380]} gap={30} />
      </div>
    </>
  );
};

/* ------------------------------------------------------------------ Property details */
export const pidCopyPos = () => ({x: GA.pid.x + textWidth(PROPERTY_ID, 24, 500, 'sans') + 30, y: GA.pid.y + 40});

export const GaPropertyDetails: React.FC<{copied?: number; copyPressed?: boolean}> = ({copied = 0, copyPressed}) => {
  const cp = pidCopyPos();
  return (
    <>
      <GaHeader />
      <GaAdminNav active="propertyDetails" />
      <T x={460} y={112} size={26} font="sans">
        Property details
      </T>
      <T x={GA.pid.x} y={GA.pid.y + 14} size={13} weight={500} font="sans" color={C.gText2} style={{letterSpacing: 1}}>
        PROPERTY ID
      </T>
      <T x={GA.pid.x} y={GA.pid.y + 40} size={24} weight={500} font="sans">
        {PROPERTY_ID}
      </T>
      <Abs x={cp.x - 12} y={cp.y - 12}>
        <Icon name="copy" size={24} color={copyPressed ? C.gBlue : C.gText2} />
      </Abs>
      {copied > 0 && (
        <div
          style={{
            position: 'absolute',
            left: cp.x,
            top: cp.y + 40,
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
          Copied
        </div>
      )}
      <Input r={{x: 460, y: 176, w: 560, h: 56}} label="Property name" value="My Property" />
      <Input r={{x: 460, y: 256, w: 560, h: 56}} label="Industry category" trailing="arrow_drop_down" value="Business & Industrial Markets" />
      <Input r={{x: 460, y: 336, w: 560, h: 56}} label="Reporting time zone" trailing="arrow_drop_down" value="Germany" />
      <Input r={{x: 460, y: 416, w: 560, h: 56}} label="Currency displayed as" trailing="arrow_drop_down" value="Euro (€)" />
      <GhostLines x={460} y={520} widths={[520, 460]} gap={30} />
      <GaRail active="admin" />
    </>
  );
};
