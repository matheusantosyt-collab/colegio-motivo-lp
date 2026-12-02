import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'

// duas versões do mesmo site: escura (padrão) e clara (?tema=claro)
if (new URLSearchParams(location.search).get('tema') === 'claro') document.documentElement.dataset.theme = 'light'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
