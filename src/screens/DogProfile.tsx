import { ON, type Theme } from '../theme'
import { dogs } from '../data'
import { Photo, ThemeButton, display } from '../ui'

export default function DogProfile({ t, dark, toggle, index, back }: { t: Theme; dark: boolean; toggle: () => void; index: number; back: () => void }) {
  const d = dogs[index]
  const [age, ...rest] = [d.age]
  void rest
  const facts: [string, string, string][] = [['Size', 'Medium', t.cTint], ['Sex', 'Female', t.vTint], ['Weight', '14 kg', t.mTint], ['Energy', 'Medium', t.sTint]]
  const check = (bg: string, ch: string, text: string) => (
    <li style={{ display: 'flex', gap: 10, alignItems: 'center' }}><span style={{ width: 22, height: 22, borderRadius: 999, background: bg, color: ON, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }} aria-hidden="true">{ch}</span>{text}</li>
  )
  const circle: React.CSSProperties = { position: 'absolute', top: 16, width: 44, height: 44, borderRadius: 999, background: t.bg, color: t.text, border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Photo tint={d.tint(t)} t={t} style={{ height: 260, flexShrink: 0 }}>
        <button type="button" aria-label="Back" onClick={back} style={{ ...circle, left: 16 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <div style={{ position: 'absolute', right: 16, top: 16 }}><ThemeButton dark={dark} toggle={toggle} t={t} /></div>
        <div style={{ position: 'absolute', bottom: 14, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 6 }} aria-hidden="true">
          <span style={{ width: 22, height: 6, borderRadius: 999, background: t.coral }} />
          {[0, 1, 2].map((k) => <span key={k} style={{ width: 6, height: 6, borderRadius: 999, background: t.text, opacity: 0.3 }} />)}
        </div>
      </Photo>
      <div style={{ flex: 1, padding: '20px 22px 0', display: 'flex', flexDirection: 'column', gap: 16, minHeight: 0, overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <h1 style={{ margin: 0, fontFamily: display, fontWeight: 700, fontSize: 34, lineHeight: 1.05, letterSpacing: '-0.03em' }}>{d.name}, <span style={{ color: t.coral }}>{age.replace('yrs', 'years')}</span></h1>
          <div style={{ fontSize: 14, color: t.muted }}>{d.shelter} · Milan, {d.distance}</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8 }}>
          {facts.map(([k, v, bg]) => <div key={k} style={{ background: bg, borderRadius: 14, padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: 2 }}><span style={{ fontSize: 11, fontWeight: 500 }}>{k}</span><span style={{ fontFamily: display, fontSize: 16, fontWeight: 700 }}>{v}</span></div>)}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <h2 style={{ margin: 0, fontFamily: display, fontWeight: 600, fontSize: 20, letterSpacing: '-0.02em' }}>About {d.name}</h2>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: t.muted }}>Found near Lambrate last spring. Gentle, curious and a little shy at first. Loves long walks and falls asleep on the sofa within minutes.</p>
        </div>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14 }}>
          {check(t.mint, '✓', 'Good with children')}
          {check(t.mint, '✓', 'Vaccinated, microchipped, spayed')}
          {check(t.sun, '?', 'Not tested with cats yet')}
        </ul>
      </div>
      <div style={{ display: 'flex', gap: 10, padding: '14px 22px 22px', borderTop: `1px solid ${t.border}` }}>
        <button type="button" onClick={back} style={{ flex: 1, height: 54, borderRadius: 999, border: `2px solid ${t.border}`, background: 'transparent', color: t.text, font: 'inherit', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Pass</button>
        <button type="button" onClick={back} style={{ flex: 2, height: 54, borderRadius: 999, border: 'none', background: t.coral, color: ON, font: 'inherit', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>I'd like to meet {d.name}</button>
      </div>
    </div>
  )
}
