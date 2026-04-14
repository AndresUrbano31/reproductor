import React from 'react';
import { Play, SkipBack, SkipForward, Repeat, Shuffle, Volume2, Maximize2 } from 'lucide-react';
import { SongDto } from '../../../application/dtos/SongDto';

interface PlayerBarProps {
  currentSong: SongDto | null;
  onNext: () => void;
  onPrevious: () => void;
}

export const PlayerBar: React.FC<PlayerBarProps> = ({ currentSong, onNext, onPrevious }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-black/80 backdrop-blur-xl border-t border-white/5 px-6 flex items-center justify-between z-50">
      {/* Canción Actual */}
      <div className="flex items-center gap-4 w-1/3">
        <div className="w-14 h-14 bg-gradient-to-br from-accent/40 to-black rounded-lg flex items-center justify-center text-accent">
          <MusicIcon />
        </div>
        <div className="overflow-hidden">
          <h4 className="text-white font-medium truncate">{currentSong?.title || 'Sin reproducción'}</h4>
          <p className="text-zinc-400 text-sm truncate">{currentSong?.artist || '--'}</p>
        </div>
      </div>

      {/* Controles Centrales */}
      <div className="flex flex-col items-center gap-2 w-1/3">
        <div className="flex items-center gap-6">
          <button className="text-zinc-400 hover:text-white transition-colors"><Shuffle size={18} /></button>
          <button onClick={onPrevious} className="text-white hover:scale-110 transition-transform"><SkipBack size={24} /></button>
          <button className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform">
            <Play size={22} fill="currentColor" />
          </button>
          <button onClick={onNext} className="text-white hover:scale-110 transition-transform"><SkipForward size={24} /></button>
          <button className="text-zinc-400 hover:text-white transition-colors"><Repeat size={18} /></button>
        </div>
        
        <div className="w-full max-w-md flex items-center gap-3">
          <span className="text-[10px] text-zinc-500">0:00</span>
          <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div className="w-1/3 h-full bg-accent"></div>
          </div>
          <span className="text-[10px] text-zinc-500">{currentSong?.durationFormatted || '0:00'}</span>
        </div>
      </div>

      {/* Volumen y Extras */}
      <div className="flex items-center justify-end gap-4 w-1/3 text-zinc-400">
        <Volume2 size={20} />
        <div className="w-24 h-1 bg-zinc-800 rounded-full">
           <div className="w-2/3 h-full bg-zinc-400"></div>
        </div>
        <Maximize2 size={18} />
      </div>
    </div>
  );
};

const MusicIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
);
