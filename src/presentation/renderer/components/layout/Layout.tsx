import React from 'react';

/**
 * Componente Layout: Estructura base de la aplicación.
 * 
 * PANEL IZQUIERDO: Navegación y Library.
 * PANEL CENTRAL: Contenido principal (Lista y Formulario).
 * PANEL INFERIOR: Controles de reproducción fijos.
 */
export const Layout: React.FC<{ 
  sidebar: React.ReactNode, 
  content: React.ReactNode, 
  player: React.ReactNode 
}> = ({ sidebar, content, player }) => {
  return (
    <div className="flex flex-col h-screen bg-background text-foreground overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-72 border-r border-white/5 bg-zinc-900/40">
          {sidebar}
        </div>
        
        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-gradient-to-b from-zinc-900/20 to-background scrollbar-hide">
          {content}
        </main>
      </div>

      {/* Player Bar */}
      <footer className="h-24 glass-panel z-50">
        {player}
      </footer>
    </div>
  );
};
