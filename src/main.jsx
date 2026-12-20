import React from 'react'
import { createRoot } from 'react-dom/client'
// Huruf judul Fraunces (OFL), disajikan dari situs sendiri lewat Vite, tanpa CDN pihak ketiga.
import '@fontsource/fraunces/latin-600.css'
import '@fontsource/fraunces/latin-700.css'
import App from './App.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
