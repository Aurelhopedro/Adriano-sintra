import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import { BackgroundMusicProvider } from './context/BackgroundMusicContext.tsx'

// Registar Service Worker para suporte offline
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then((reg) => {
        console.log('[SW] Registado com sucesso:', reg.scope);
      })
      .catch((err) => {
        console.warn('[SW] Falha ao registar:', err);
      });
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <BackgroundMusicProvider>
        <App />
      </BackgroundMusicProvider>
    </BrowserRouter>
  </StrictMode>,
)
