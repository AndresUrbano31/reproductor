import React from 'react';
import { Trash2, Music2, Clock } from 'lucide-react';
import { SongViewModel } from '../../types/view-models';

interface PlaylistListProps {
  songs: SongViewModel[];
  currentSong: SongViewModel | null;
  onRemove: (id: string) => void;
  onSelectSong?: (song: SongViewModel) => void;
}

export const PlaylistList: React.FC<PlaylistListProps> = ({ songs, currentSong, onRemove, onSelectSong }) => {
  return (
    <div className="flex flex-col gap-1 p-6">
      <div className="grid grid-cols-[48px_1fr_1fr_80px_60px] gap-4 px-4 py-3 text-zinc-500 text-[10px] font-bold uppercase tracking-wider border-b border-white/5 mb-2">
        <span>#</span>
        <span>Título</span>
        <span>Artista</span>
        <span className="text-center"><Clock size={14} className="inline mr-1" /> Tiempo</span>
        <span className="text-right">Acción</span>
      </div>

      {songs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-zinc-600 gap-4">
          <div className="p-4 bg-zinc-900 rounded-full border border-white/5">
            <Music2 size={40} />
          </div>
          <p className="text-sm font-medium">Tu playlist está vacía</p>
        </div>
      ) : (
        songs.map((song, index) => (
          <div
            key={song.id}
            onClick={() => onSelectSong?.(song)}
            className={`grid grid-cols-[48px_1fr_1fr_80px_60px] gap-4 px-4 py-3 rounded-xl transition-all items-center group cursor-pointer ${
              currentSong?.id === song.id ? 'bg-accent/10' : 'hover:bg-white/5'
            }`}
          >
            <span className="text-zinc-600 text-xs tabular-nums font-medium">
              {currentSong?.id === song.id ? <div className="text-accent animate-pulse">▶</div> : index + 1}
            </span>
            <div className={`text-sm font-medium truncate ${currentSong?.id === song.id ? 'text-accent' : 'text-zinc-200'}`}>
              {song.title}
            </div>
            <div className="text-zinc-500 text-sm truncate">{song.artist}</div>
            <div className="text-zinc-500 text-xs text-center tabular-nums">{song.durationFormatted}</div>
            <div className="flex justify-end pr-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(song.id);
                }}
                className="text-zinc-600 hover:text-red-400 p-1.5 rounded-lg hover:bg-red-400/10 transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};