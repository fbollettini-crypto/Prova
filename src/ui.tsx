import type { CSSProperties, ReactNode } from 'react'
import { ON, type Theme } from './theme'

export const display = 'Outfit, Inter, sans-serif'
export const Ctx = { font: 'Inter, ui-sans-serif, system-ui, sans-serif' }

export const Heart = ({ size, fill = ON }: { size: number; fill?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} aria-hidden="true"><path d="M12 21s-7-4.5-9-9.5C1.5 7 4.5 4 7.5 4c2 0 3.5 1 4.5 2.5C13 5 14.5 4 16.5 4c3 0 6 3 4.5 7.5-2 5-9 9.5-9 9.5z" /></svg>
)

export const Logo = ({ t, size = 32, color, text = 20 }: { t: Theme; size?: number; color?: string; text?: number }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <div style={{ width: size, height: size, borderRadius: size > 34 ? 12 : 10, background: color ?? t.coral, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Heart size={size / 2} /></div>
    <div style={{ fontFamily: display, fontWeight: 700, fontSize: text, letterSpacing: '-0.02em' }}>pawmatch</div>
  </div>
)

export function ThemeButton({ dark, toggle, t }: { dark: boolean; toggle: () => void; t: Theme }) {
  return (
    <button type="button" aria-label="Switch light or dark theme" onClick={toggle} style={{ width: 44, height: 44, borderRadius: 999, border: `1px solid ${t.border}`, background: t.surface, color: t.text, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
      {dark
        ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" /></svg>}
    </button>
  )
}

export const Paw = ({ size = 56, color }: { size?: number; color: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} opacity=".55" aria-hidden="true"><ellipse cx="5.5" cy="10" rx="2" ry="2.6" /><ellipse cx="9.5" cy="5.8" rx="2" ry="2.6" /><ellipse cx="14.5" cy="5.8" rx="2" ry="2.6" /><ellipse cx="18.5" cy="10" rx="2" ry="2.6" /><path d="M12 11c-3 0-6 3.5-6 6 0 2 1.7 2.6 3 2.3 1-.2 1.9-.6 3-.6s2 .4 3 .6c1.3.3 3-.3 3-2.3 0-2.5-3-6-6-6z" /></svg>
)

/** Photo placeholder: the design's dog photos are uploaded assets, so a tinted block with a paw stands in. */
export const Photo = ({ tint, t, children, style }: { tint: string; t: Theme; children?: ReactNode; style?: CSSProperties }) => (
  <div style={{ background: tint, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', ...style }}>
    <Paw color={t.text} size={72} />
    {children}
  </div>
)

export const Tag = ({ bg, children }: { bg: string; children: ReactNode }) => (
  <span style={{ background: bg, borderRadius: 999, padding: '5px 10px', fontSize: 12, fontWeight: 600 }}>{children}</span>
)

export const btn = (bg: string, h = 54): CSSProperties => ({ height: h, borderRadius: 999, background: bg, color: ON, border: 'none', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', font: 'inherit', fontWeight: 600, fontSize: 16 } as CSSProperties)

export type Tab = 'discover' | 'matches'
export function BottomNav({ t, tab, go }: { t: Theme; tab: Tab; go: (tab: Tab) => void }) {
  const item = (id: Tab | 'profile', label: string, icon: ReactNode) => {
    const on = tab === id
    return (
      <button type="button" key={id} onClick={() => id !== 'profile' && go(id)} style={{ background: 'none', border: 'none', font: 'inherit', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, color: on ? t.coral : t.muted, fontSize: 12, fontWeight: on ? 700 : 500 }}>{icon}{label}</button>
    )
  }
  const p = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  return (
    <nav style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', borderTop: `1px solid ${t.border}`, height: 64, flexShrink: 0 }}>
      {item('discover', 'Discover', <svg {...p}><rect x="5" y="3" width="14" height="18" rx="3" /></svg>)}
      {item('matches', 'Matches', <svg {...p}><path d="M4 5h16v11H9l-5 4z" /></svg>)}
      {item('profile', 'Profile', <svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>)}
    </nav>
  )
}
