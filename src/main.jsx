import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './index.css';

/**
 * ============================================================================
 * PUNTO DE ENTRADA: main.jsx
 * ============================================================================
 * 
 * En React 18+, usamos `createRoot` desde 'react-dom/client' para habilitar
 * el nuevo motor concurrente de React.
 * 
 * `React.StrictMode` ayuda a identificar efectos secundarios inesperados
 * durante el desarrollo (por ejemplo ejecutando ciertos montajes 2 veces en dev).
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
