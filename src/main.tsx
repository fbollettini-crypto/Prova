import { createRoot } from 'react-dom/client'
import App from './App'

document.body.style.margin = '0'
document.body.style.fontFamily = 'Inter, ui-sans-serif, system-ui, sans-serif'
createRoot(document.getElementById('root')!).render(<App />)
