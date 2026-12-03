import { useState } from 'react'
import { ON, type Theme } from '../theme'
import { dogs } from '../data'
import { BottomNav, Logo, Photo, Tag, ThemeButton, display, type Tab } from '../ui'

export default function Swipe({ t, dark, toggle, go, openProfile }: { t: Theme; dark: boolean; toggle: () => void; go: (tab: Tab) => void; openProfile: (i: number) => void }) {
  const [i, setI] = useState(0)
  const [match, setMatch] = useState(false)
  const d = dogs[i % dogs.length]
  const tints = [t.cTint, t.vTint, t.mTint, t.sTint]
  const next = () => { setI(i + 1); setMatch(false) }
  const round = (size: number): React.CSSProperties => ({ width: size, height: size, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' })
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 20px 10px' }}>
        <Logo t={t} />
        <div style={{ display: 'flex', gap: 8 }}>
          <ThemeButton dark={dark} toggle={toggle} t={t} />
          <button type="button" aria-label="Filters" style={{ ...round(44), border: `1px solid ${t.border}`, background: t.surface, color: t.text }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" /></svg>
          </button>
        </div>
      </header>
      <div style={{ flex: 1, padding: '6px 20px 0', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div role="button" tabIndex={0} onClick={() => openProfile(i % dogs.length)} onKeyDown={(e) => e.key === 'Enter' && openProfile(i % dogs.length)} style={{ flex: 1, borderRadius: 24, overflow: 'hidden', display: 'flex', flexDirection: 'column', background: t.surface, minHeight: 0, cursor: 'pointer' }}>
          <Photo tint={d.tint(t)} t={t} style={{ flex: 1, minHeight: 0 }}>
            <span style={{ position: 'absolute', right: 14, top: 14, background: t.bg, borderRadius: 999, padding: '6px 12px', fontSize: 13, fontWeight: 600, display: 'flex', gap: 6, alignItems: 'center' }}><span style={{ width: 8, height: 8, borderRadius: 999, background: t.mint }} />{d.distance}</span>
          </Photo>
          <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span style={{ fontFamily: display, fontWeight: 700, fontSize: 30, letterSpacing: '-0.03em' }}>{d.name}</span>
              <span style={{ fontSize: 16, color: t.muted }}>{d.age}</span>
            </div>
            <div style={{ fontSize: 14, color: t.muted }}>{d.breed} · {d.shelter}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{d.tags.map((l, k) => <Tag key={l} bg={tints[k % 4]}>{l}</Tag>)}</div>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '18px 0 14px' }}>
        <button type="button" aria-label="Pass" onClick={next} style={{ ...round(64), border: `2px solid ${t.border}`, background: t.surface, color: t.text }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <button type="button" aria-label="Like" onClick={() => (d.matches ? setMatch(true) : next())} style={{ ...round(78), border: 'none', background: t.coral }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill={ON} aria-hidden="true"><path d="M12 21s-7-4.5-9-9.5C1.5 7 4.5 4 7.5 4c2 0 3.5 1 4.5 2.5C13 5 14.5 4 16.5 4c3 0 6 3 4.5 7.5-2 5-9 9.5-9 9.5z" /></svg>
        </button>
        <button type="button" aria-label="See full profile" onClick={() => openProfile(i % dogs.length)} style={{ ...round(64), border: 'none', background: t.sun, color: ON }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></svg>
        </button>
      </div>
      <BottomNav t={t} tab="discover" go={go} />
      {match && (
        <div style={{ position: 'absolute', inset: 0, background: t.coral, color: ON, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 32, gap: 16, boxSizing: 'border-box' }}>
          <span style={{ alignSelf: 'flex-start', background: ON, color: '#fff', borderRadius: 999, padding: '6px 12px', fontSize: 13, fontWeight: 600 }}>It's a match</span>
          <h2 style={{ margin: 0, fontFamily: display, fontWeight: 700, fontSize: 44, lineHeight: 1.02, letterSpacing: '-0.03em' }}>{d.name} likes you too</h2>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5 }}>{d.shelter} has approved your profile. Send a message to book a first visit.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
            <button type="button" onClick={() => go('matches')} style={{ height: 54, borderRadius: 999, background: ON, color: '#fff', border: 'none', font: 'inherit', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Message the shelter</button>
            <button type="button" onClick={next} style={{ height: 54, borderRadius: 999, background: 'transparent', color: ON, border: `2px solid ${ON}`, font: 'inherit', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Keep swiping</button>
          </div>
        </div>
      )}
    </div>
  )
}
