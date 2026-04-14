import React from 'react';
import { Play, Plus, Clock, Trash2, MoreHorizontal } from 'lucide-react';
import { SongDto } from '../../../application/dtos/SongDto';

interface PlaylistViewProps {
  songs: SongDto[];
  currentSong: SongDto | null;
  onRemove: (id: string) => void;
  onAddClick: () => void;
}

export const PlaylistView: React.FC<PlaylistViewProps> = ({ songs, currentSong, onRemove, onAddClick }) => {
  return (
    <div className="flex-1 overflow-y-auto p-10 pb-32 scrollbar-hide">
      <header className="flex items-end gap-6 mb-10">
        <div className="w-60 h-60 bg-gradient-to-br from-violet-600 to-indigo-900 rounded-2xl shadow-2xl flex items-center justify-center text-white/20">
          <Play size={120} fill="currentColor" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">Playlist Pública</p>
          <h2 className="text-7xl font-black text-white mb-6">Mi Música</h2>
          <div className="flex items-center gap-4">
            <button key="play-all" className="bg-white text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">
              Reproducir Todo
            </button>
            <button 
              onClick={onAddClick}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <Plus size={24} />
            </button>
          </div>
        </div>
      </header>

      <div className="space-y-4">
        <div className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-4 px-4 py-2 text-zinc-500 text-xs font-bold uppercase tracking-wider border-b border-white/5">
          <span className="w-8 text-center">#</span>
          <span>Título</span>
          <span>Álbum/Artista</span>
          <span className="w-20 text-center"><Clock size={16} /></span>
          <span className="w-20 text-right">Acción</span>
        </div>

        {songs.length === 0 ? (
          <div className="py-20 text-center text-zinc-500 italic">
            La playlist está vacía. Añade algunas canciones para empezar.
          </div>
        ) : (
          songs.map((song, index) => (
            <div 
              key={song.id} 
              className={`grid grid-cols-[auto_1fr_1fr_auto_auto] gap-4 px-4 py-3 rounded-xl transition-colors items-center group ${
                currentSong?.id === song.id ? 'bg-accent/20' : 'hover:bg-white/5'
              }`}
            >
              <span className="w-8 text-center text-zinc-500 tabular-nums">
                {currentSong?.id === song.id ? <div className="text-accent">▶</div> : index + 1}
              </span>
              <div className="font-medium text-white truncate">{song.title}</div>
              <div className="text-zinc-400 truncate">{song.artist}</div>
              <div className="w-20 text-center text-zinc-500 text-sm">{song.durationFormatted}</div>
              <div className="w-20 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button onClick={() => onRemove(song.id)} className="text-zinc-500 hover:text-red-400 p-1">
                  <Trash2 size={16} />
                 </button>
                 <button className="text-zinc-500 hover:text-white p-1">
                  <MoreHorizontal size={16} />
                 </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
