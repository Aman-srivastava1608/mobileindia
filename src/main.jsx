import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/manrope/wght.css'
import 'lenis/dist/lenis.css'
import './styles.css'
import App from './App'

const root = document.getElementById('root')
if (root.hasAttribute('data-prerendered')) {
  hydrateRoot(root, <App />)
} else {
  createRoot(root).render(<App />)
}
