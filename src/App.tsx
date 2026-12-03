import { useState } from 'react'
import { dark as D, light as L } from './theme'
import type { Tab } from './ui'
import Welcome from './screens/Welcome'
import Swipe from './screens/Swipe'
import DogProfile from './screens/DogProfile'
import Matches from './screens/Matches'
import Shelter from './screens/Shelter'

type View = { name: 'welcome' } | { name: 'discover' } | { name: 'profile'; dog: number } | { name: 'matches' } | { name: 'shelter' }

export default function App() {
  const [isDark, setDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches)
  const [view, setView] = useState<View>({ name: 'welcome' })
  const t = isDark ? D : L
  const toggle = () => setDark(!isDark)
  const go = (tab: Tab) => setView(tab === 'discover' ? { name: 'discover' } : { name: 'matches' })
  const common = { t, dark: isDark, toggle }

  document.body.style.background = t.bg
  document.body.style.color = t.text

  if (view.name === 'shelter') return <Shelter {...common} />

  return (
    <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', background: isDark ? '#08070d' : '#ECEAF4' }}>
      <div style={{ width: '100%', maxWidth: 390, height: '100vh', maxHeight: 844, margin: 'auto 0', background: t.bg, overflow: 'hidden', boxShadow: '0 0 0 1px ' + t.border }}>
        {view.name === 'welcome' && <Welcome {...common} onOwner={() => setView({ name: 'discover' })} onShelter={() => setView({ name: 'shelter' })} />}
        {view.name === 'discover' && <Swipe {...common} go={go} openProfile={(dog) => setView({ name: 'profile', dog })} />}
        {view.name === 'profile' && <DogProfile {...common} index={view.dog} back={() => setView({ name: 'discover' })} />}
        {view.name === 'matches' && <Matches {...common} go={go} />}
      </div>
    </div>
  )
}
