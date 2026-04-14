import React from 'react';
import { Music, Settings } from 'lucide-react';

export const Sidebar: React.FC<{ onLoadTestSongs?: () => void }> = () => {
  return (
    <aside className="w-64 glass-panel h-screen flex flex-col p-6 gap-6">
      <div className="flex items-center gap-3 text-accent">
        <div className="p-2 bg-accent/20 rounded-xl">
          <Music size={24} />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white">Antigravity</h1>
      </div>

      <div className="mt-auto">
        <button className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all w-full text-zinc-400 hover:text-white hover:bg-white/5">
          <Settings size={20} />
          <span>Ajustes</span>
        </button>
      </div>
    </aside>
  );
};