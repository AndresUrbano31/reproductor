import React, { useState } from 'react';
import { X, Save, Music } from 'lucide-react';
import { SongDto } from '../../../application/dtos/SongDto';

interface AddSongModalProps {
  onClose: () => void;
  onAdd: (song: SongDto) => void;
}

export const AddSongModal: React.FC<AddSongModalProps> = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    duration: '',
    audioPath: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.artist) return;

    const newSong: SongDto = {
      id: crypto.randomUUID(), // En producción esto vendría del controlador o se generaría en el dominio
      title: formData.title,
      artist: formData.artist,
      duration: parseInt(formData.duration) || 0,
      audioPath: formData.audioPath || '/tmp/audio.mp3',
    };

    onAdd(newSong);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100] animate-fade-in p-4">
      <div className="w-full max-w-md glass-panel rounded-3xl p-8 shadow-2xl animate-slide-up">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <Music className="text-accent" />
            <h3 className="text-xl font-bold text-white">Nueva Canción</h3>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputGroup label="Título" value={formData.title} onChange={v => setFormData({...formData, title: v})} placeholder="ej: Bohemian Rhapsody" />
          <InputGroup label="Artista" value={formData.artist} onChange={v => setFormData({...formData, artist: v})} placeholder="ej: Queen" />
          <div className="grid grid-cols-2 gap-4">
            <InputGroup label="Duración (seg)" type="number" value={formData.duration} onChange={v => setFormData({...formData, duration: v})} placeholder="240" />
            <InputGroup label="Ruta Archivo" value={formData.audioPath} onChange={v => setFormData({...formData, audioPath: v})} placeholder="/music/queen.mp3" />
          </div>

          <button type="submit" className="w-full btn-accent font-bold mt-4 h-12 justify-center">
            <Save size={20} />
            Guardar en Biblioteca
          </button>
        </form>
      </div>
    </div>
  );
};

const InputGroup = ({ label, value, onChange, placeholder, type = "text" }: { label: string, value: string, onChange: (v: string) => void, placeholder: string, type?: string }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-bold text-zinc-500 uppercase ml-1">{label}</label>
    <input 
      type={type} 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="bg-black/40 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-zinc-700 focus:outline-none focus:border-accent/50 transition-colors"
    />
  </div>
);
