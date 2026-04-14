import React, { useState } from 'react';
import { PlusCircle, FolderOpen } from 'lucide-react';

interface SongFormProps {
  onAdd: (song: any, position: 'start' | 'end' | number) => void;
  playlistSize: number;
  onRefresh: () => void;
}

export const SongForm: React.FC<SongFormProps> = ({ playlistSize, onRefresh }) => {
  const [position, setPosition] = useState<'start' | 'end' | 'custom'>('end');
  const [customIndex, setCustomIndex] = useState('0');
  const [loading, setLoading] = useState(false);

  const handleOpenFiles = async () => {
    try {
      setLoading(true);
      const filePaths = await window.playlistAPI.openFileDialog();
      if (!filePaths || filePaths.length === 0) return;

      for (const filePath of filePaths) {
        const song = await window.playlistAPI.addFile(filePath);

        if (position === 'start') {
          await window.playlistAPI.removeSong(song.id);
          await window.playlistAPI.addSongAtBeginning(song);
        } else if (position === 'custom') {
          await window.playlistAPI.removeSong(song.id);
          await window.playlistAPI.addSongAtPosition(parseInt(customIndex) || 0, song);
        }
      }

      onRefresh();
    } catch (error) {
      console.error('Error cargando archivos:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 border-b border-white/5 bg-zinc-900/20">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-6 text-zinc-400">
          <PlusCircle size={20} className="text-accent" />
          <h3 className="text-sm font-bold uppercase tracking-widest">Añadir Nueva Pista</h3>
        </div>

        <div className="flex flex-wrap items-end gap-6">
          <div className="w-56 flex flex-col gap-2">
            <label className="text-[10px] font-bold text-zinc-600 uppercase">Posición</label>
            <select
              className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent cursor-pointer"
              value={position}
              onChange={e => setPosition(e.target.value as any)}
            >
              <option value="end">Al final</option>
              <option value="start">Al inicio</option>
              <option value="custom">Elegir posición...</option>
            </select>
          </div>

          {position === 'custom' && (
            <div className="w-24 flex flex-col gap-2">
              <label className="text-[10px] font-bold text-zinc-600 uppercase">Índice</label>
              <input
                type="number"
                min="0"
                max={playlistSize}
                className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent"
                value={customIndex}
                onChange={e => setCustomIndex(e.target.value)}
              />
            </div>
          )}

          <button
            onClick={handleOpenFiles}
            disabled={loading}
            className="flex items-center gap-2 bg-accent text-white px-8 py-2.5 rounded-lg font-bold text-sm h-[42px] hover:bg-accent/80 transition-all active:scale-95 shadow-lg shadow-accent/20 disabled:opacity-50"
          >
            <FolderOpen size={16} />
            {loading ? 'Cargando...' : 'Añadir Canciones'}
          </button>
        </div>
      </div>
    </div>
  );
};