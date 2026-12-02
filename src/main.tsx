import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'

// duas versões do mesmo site: clara (padrão) e escura (?tema=escuro)
if (new URLSearchParams(location.search).get('tema') !== 'escuro') document.documentElement.dataset.theme = 'light'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
