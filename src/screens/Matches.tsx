import { ON, type Theme } from '../theme'
import { BottomNav, Photo, ThemeButton, display, type Tab } from '../ui'

export default function Matches({ t, dark, toggle, go }: { t: Theme; dark: boolean; toggle: () => void; go: (tab: Tab) => void }) {
  const fresh = [{ name: 'Luna', tint: t.sTint, ring: t.sun }, { name: 'Brina', tint: t.mTint, ring: t.mint }, { name: 'Pepe', tint: t.cTint, ring: t.coral }, { name: 'Nina', tint: t.vTint, ring: t.violet }]
  const chat = (name: string, tint: string, time: string, last: string, status: string, chip: string) => ({ name, tint, time, last, status, chip })
  const chats = [
    chat('Luna · Amici a 4 Zampe', t.sTint, '10:42', 'Great! Would Saturday at 11 work for a first visit?', 'Visit proposed', t.coral),
    chat('Brina · Canile di Segrate', t.mTint, 'Yesterday', 'You: Does she get along with other dogs?', 'Waiting for shelter', t.sun),
    chat('Pepe · ENPA Milano', t.cTint, 'Mon', 'Thanks for your interest, here is the adoption form.', 'Form to fill in', t.violet),
    chat('Nina · Rifugio Cascina', t.vTint, '28 Nov', 'See you on Thursday at the shelter.', 'Visit booked', t.mint),
  ]
  const label: React.CSSProperties = { fontSize: 13, fontWeight: 600, color: t.muted }
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, padding: '22px 20px 0', display: 'flex', flexDirection: 'column', gap: 20, minHeight: 0, overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, fontFamily: display, fontWeight: 700, fontSize: 34, lineHeight: 1.05, letterSpacing: '-0.03em' }}>Your <span style={{ color: t.coral }}>matches</span></h1>
          <ThemeButton dark={dark} toggle={toggle} t={t} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={label}>New matches</div>
          <div style={{ display: 'flex', gap: 14 }}>
            {fresh.map((m) => (
              <div key={m.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 68 }}>
                <Photo tint={m.tint} t={t} style={{ width: 64, height: 64, borderRadius: 999, border: `3px solid ${m.ring}`, boxSizing: 'border-box', overflow: 'hidden' }} />
                <span style={{ fontSize: 13, fontWeight: 600 }}>{m.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ ...label, marginBottom: 6 }}>Conversations</div>
          {chats.map((c) => (
            <div key={c.name} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '12px 0', borderBottom: `1px solid ${t.border}` }}>
              <Photo tint={c.tint} t={t} style={{ width: 52, height: 52, borderRadius: 999, flexShrink: 0, overflow: 'hidden' }} />
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}><span style={{ fontWeight: 600, fontSize: 15 }}>{c.name}</span><span style={{ fontSize: 12, color: t.muted }}>{c.time}</span></div>
                <span style={{ fontSize: 13, color: t.muted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.last}</span>
                <span style={{ alignSelf: 'flex-start', marginTop: 2, borderRadius: 999, padding: '3px 9px', fontSize: 11, fontWeight: 700, color: ON, background: c.chip }}>{c.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav t={t} tab="matches" go={go} />
    </div>
  )
}
