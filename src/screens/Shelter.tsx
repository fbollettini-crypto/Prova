import { useState } from 'react'
import { ON, type Theme } from '../theme'
import { dogs } from '../data'
import { Heart, Logo, Photo, ThemeButton, btn, display } from '../ui'

const base = [
  { id: 1, name: 'Giulia Rossi', city: 'Milan, Città Studi', dog: 'Luna', home: 'Flat with balcony, 2 kids', when: 'Today' },
  { id: 2, name: 'Marco Bianchi', city: 'Sesto San Giovanni', dog: 'Brina', home: 'House with garden', when: 'Today' },
  { id: 3, name: 'Sara Conti', city: 'Milan, Navigli', dog: 'Otto', home: 'Flat, works from home', when: 'Yesterday' },
  { id: 4, name: 'Luca Ferri', city: 'Monza', dog: 'Luna', home: 'House, has a cat', when: '1 Dec' },
]

export default function Shelter({ t, dark, toggle }: { t: Theme; dark: boolean; toggle: () => void }) {
  const [status, setStatus] = useState<Record<number, 'ok' | 'no'>>({})
  const pill = { borderRadius: 999, padding: '6px 12px', fontSize: 13, fontWeight: 700 }
  const kpis = [['18', 'Dogs listed', t.vTint, t.violet], ['142', 'Likes this week', t.cTint, t.coral], ['6', 'Requests to review', t.sTint, t.sun], ['23', 'Adopted in 2026', t.mTint, t.mint]]
  const navItem = (label: string, on = false, badge?: string) => (
    <a href="#" onClick={(e) => e.preventDefault()} style={{ display: 'flex', alignItems: 'center', justifyContent: badge ? 'space-between' : 'flex-start', gap: 10, padding: on ? 12 : '12px 12px 12px 30px', borderRadius: 12, background: on ? t.vTint : 'transparent', color: t.text, textDecoration: 'none', fontWeight: on ? 700 : 400, fontSize: 15 }}>
      {on && <span style={{ width: 8, height: 8, borderRadius: 999, background: t.violet }} />}{label}
      {badge && <span style={{ background: t.coral, color: ON, borderRadius: 999, padding: '2px 8px', fontSize: 12, fontWeight: 700 }}>{badge}</span>}
    </a>
  )
  const cell: React.CSSProperties = { textAlign: 'left', padding: '12px 14px', fontSize: 14 }
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexWrap: 'wrap', alignItems: 'stretch' }}>
      <aside style={{ flex: '1 1 220px', maxWidth: 260, background: t.surface, padding: '28px 18px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 11, background: t.violet, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Heart size={18} /></div>
          <div style={{ display: 'flex', flexDirection: 'column' }}><span style={{ fontFamily: display, fontWeight: 700, fontSize: 20, letterSpacing: '-0.02em', lineHeight: 1.1 }}>pawmatch</span><span style={{ fontSize: 12, fontWeight: 600, color: t.muted }}>for shelters</span></div>
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>{navItem('Overview', true)}{navItem('My dogs')}{navItem('Adoption requests', false, '6')}{navItem('Messages')}{navItem('Shelter profile')}</nav>
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}><ThemeButton dark={dark} toggle={toggle} t={t} /></div>
          <div style={{ fontSize: 13, color: t.muted }}>Rifugio Amici a 4 Zampe<br />Milan</div>
        </div>
      </aside>
      <main style={{ flex: '999 1 560px', minWidth: 0, padding: '36px 40px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: t.muted }}>Thursday 3 December</div>
            <h1 style={{ margin: 0, fontFamily: display, fontWeight: 700, fontSize: 40, lineHeight: 1.1, letterSpacing: '-0.03em' }}>6 people want to <span style={{ color: t.violet }}>meet your dogs</span></h1>
          </div>
          <button type="button" style={{ ...btn(t.coral, 48), padding: '0 22px' }}>+ Add a dog</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
          {kpis.map(([v, l, tint, accent]) => (
            <div key={l} style={{ background: tint, borderRadius: 20, padding: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ width: 28, height: 6, borderRadius: 999, background: accent }} />
              <span style={{ fontFamily: display, fontWeight: 700, fontSize: 44, lineHeight: 1, letterSpacing: '-0.03em' }}>{v}</span>
              <span style={{ fontSize: 14, fontWeight: 500 }}>{l}</span>
            </div>
          ))}
        </div>
        <section style={{ background: t.surface, borderRadius: 20, padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ margin: 0, fontFamily: display, fontWeight: 700, fontSize: 24, letterSpacing: '-0.02em' }}>Adoption requests</h2>
          <p style={{ margin: 0, fontSize: 14, color: t.muted }}>These people liked one of your dogs. Accept to create a match and open a chat.</p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
              <thead><tr style={{ color: t.muted, borderBottom: `1px solid ${t.border}` }}>{['Adopter', 'Dog', 'Home', 'Liked', ''].map((h) => <th key={h} style={{ ...cell, fontSize: 12, fontWeight: 600 }}>{h}</th>)}</tr></thead>
              <tbody>
                {base.map((r) => {
                  const s = status[r.id]
                  const dogTint = dogs.find((d) => d.name === r.dog)!.tint(t)
                  return (
                    <tr key={r.id} style={{ borderBottom: `1px solid ${t.border}` }}>
                      <td style={cell}><span style={{ fontWeight: 600 }}>{r.name}</span><br /><span style={{ fontSize: 13, color: t.muted }}>{r.city}</span></td>
                      <td style={cell}><span style={{ background: dogTint, borderRadius: 999, padding: '4px 10px', fontSize: 13, fontWeight: 600 }}>{r.dog}</span></td>
                      <td style={{ ...cell, color: t.muted }}>{r.home}</td>
                      <td style={{ ...cell, color: t.muted }}>{r.when}</td>
                      <td style={cell}>
                        {!s ? (
                          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                            <button type="button" onClick={() => setStatus({ ...status, [r.id]: 'no' })} style={{ height: 40, padding: '0 16px', borderRadius: 999, border: `1px solid ${t.border}`, background: t.bg, color: t.text, font: 'inherit', fontWeight: 600, cursor: 'pointer' }}>Decline</button>
                            <button type="button" onClick={() => setStatus({ ...status, [r.id]: 'ok' })} style={{ height: 40, padding: '0 16px', borderRadius: 999, border: 'none', background: t.mint, color: ON, font: 'inherit', fontWeight: 600, cursor: 'pointer' }}>Accept match</button>
                          </div>
                        ) : (
                          <div style={{ textAlign: 'right' }}><span style={{ ...pill, background: s === 'ok' ? t.mint : t.border, color: s === 'ok' ? ON : t.text }}>{s === 'ok' ? 'Matched, chat open' : 'Declined'}</span></div>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ margin: 0, fontFamily: display, fontWeight: 700, fontSize: 24, letterSpacing: '-0.02em' }}>Your dogs</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
            {dogs.map((d) => (
              <div key={d.name} style={{ background: t.surface, borderRadius: 20, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <Photo tint={d.tint(t)} t={t} style={{ height: 140 }} />
                <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span style={{ fontFamily: display, fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>{d.name}</span>
                  <span style={{ fontSize: 13, color: t.muted }}>{d.info}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}><Heart size={14} fill={t.coral} />{d.likes}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
