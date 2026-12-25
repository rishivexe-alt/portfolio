import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/poppins/latin-600.css'
import '@fontsource/poppins/latin-700.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/hanken-grotesk/index.css'
import App from './App'
import './styles/base.css'
import './styles/ribbon.css'
import './styles/sections.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
