import { useState, type CSSProperties } from 'react'
import { ON, type Theme } from '../theme'
import { Logo, ThemeButton, Tag, btn, display } from '../ui'

export default function Welcome({ t, dark, toggle, onOwner, onShelter }: { t: Theme; dark: boolean; toggle: () => void; onOwner: () => void; onShelter: () => void }) {
  const [role, setRole] = useState<'owner' | 'shelter'>('owner')
  const owner = role === 'owner'
  const card = (on: boolean, color: string): CSSProperties => ({ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6, padding: 14, borderRadius: 16, cursor: 'pointer', textAlign: 'left', font: 'inherit', minHeight: 96, color: t.text, background: on ? t.surface : t.bg, border: `2px solid ${on ? color : t.border}` })
  const input: CSSProperties = { height: 40, border: `1px solid ${t.border}`, borderRadius: 12, padding: '0 14px', fontSize: 15, background: t.surface, color: t.text, font: 'inherit' }
  const label: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13, fontWeight: 500 }
  const icon = (bg: string, path: React.ReactNode) => <span style={{ width: 32, height: 32, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={ON} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{path}</svg></span>
  return (
    <div style={{ minHeight: '100%', display: 'flex', flexDirection: 'column', padding: '22px 24px 20px', gap: 16, boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Logo t={t} size={38} text={22} />
        <ThemeButton dark={dark} toggle={toggle} t={t} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}><Tag bg={t.cTint}>Adopt</Tag><Tag bg={t.vTint}>Don't shop</Tag><Tag bg={t.mTint}>1,240 dogs near you</Tag></div>
        <h1 style={{ margin: 0, fontFamily: display, fontWeight: 700, fontSize: 32, lineHeight: 1.05, letterSpacing: '-0.03em' }}>Find the dog that's <span style={{ color: t.coral }}>meant for you</span></h1>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.45, color: t.muted }}>Swipe through shelter dogs near you. When you both say yes, the shelter gets in touch.</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 13, fontWeight: 600 }}>I'm signing up as</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
          <button type="button" onClick={() => setRole('owner')} style={card(owner, t.coral)}>
            {icon(t.coral, <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>)}
            <span style={{ fontWeight: 600, fontSize: 15 }}>Future owner</span><span style={{ fontSize: 12, color: t.muted }}>I want to adopt</span>
          </button>
          <button type="button" onClick={() => setRole('shelter')} style={card(!owner, t.violet)}>
            {icon(t.violet, <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-5h4v5" /></>)}
            <span style={{ fontWeight: 600, fontSize: 15 }}>Shelter</span><span style={{ fontSize: 12, color: t.muted }}>I list dogs</span>
          </button>
        </div>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); owner ? onOwner() : onShelter() }} style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {owner ? <>
          <label style={label}>Full name<input style={input} placeholder="Giulia Rossi" /></label>
          <label style={label}>City<input style={input} placeholder="Milan" /></label>
        </> : <>
          <label style={label}>Shelter name<input style={input} placeholder="Rifugio Amici a 4 Zampe" /></label>
          <label style={label}>Registration number<input style={input} placeholder="[SHELTER ID]" /></label>
        </>}
        <label style={label}>Email<input type="email" style={input} placeholder="you@email.com" /></label>
        <label style={label}>Password<input type="password" style={input} placeholder="At least 8 characters" /></label>
        <div style={{ marginTop: 'auto', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button type="submit" style={btn(owner ? t.coral : t.violet)}>{owner ? 'Create account and start swiping' : 'Create shelter account'}</button>
          <div style={{ fontSize: 13, color: t.muted, textAlign: 'center' }}>Already registered? <a href="#" onClick={(e) => e.preventDefault()} style={{ color: t.violet, fontWeight: 600 }}>Log in</a></div>
        </div>
      </form>
    </div>
  )
}
