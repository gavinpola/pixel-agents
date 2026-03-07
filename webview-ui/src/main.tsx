import './index.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App.tsx';

// Initialize Electron bridge if running in Electron
const isElectron = typeof window !== 'undefined' && 'pixelAgents' in window;
if (isElectron) {
  import('./electronApi.js').then(({ initElectronBridge }) => {
    initElectronBridge();
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
