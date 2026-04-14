import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './presentation/renderer/App';
import './presentation/styles/index.css';

/**
 * Entry Point del Renderer (React).
 * 
 * DESIGN DECISION: Monta la aplicación profesional de React en el DOM,
 * importando los estilos globales generados por Tailwind.
 */
const container = document.getElementById('root');

if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  console.error('CRÍTICO: No se encontró el contenedor #root en el DOM.');
}
