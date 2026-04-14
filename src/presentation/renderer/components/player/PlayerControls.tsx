import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle } from 'lucide-react';
import { SongDto } from '../../../../application/dtos/SongDto';
import { audioPlayer } from '../../services/audioPlayer';

interface PlayerControlsProps {
  onNext: () => Promise<void>;
  onPrevious: () => Promise<void>;
  onPlayPause: () => Promise<void>;
  isPlaying?: boolean;
  currentSong?: SongDto | null;
}

export const PlayerControls: React.FC<PlayerControlsProps> = ({ 
  onNext, 
  onPrevious, 
  onPlayPause,
  isPlaying = false,
  currentSong
}) => {
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [duration, setDuration] = useState('0:00');

  useEffect(() => {
    const fmt = (s: number) => {
      const m = Math.floor(s / 60);
      const sec = Math.floor(s % 60).toString().padStart(2, '0');
      return `${m}:${sec}`;
    };

    audioPlayer.onTimeUpdate((current, total) => {
      if (!total || isNaN(total)) return;
      setProgress((current / total) * 100);
      setCurrentTime(fmt(current));
      setDuration(fmt(total));
    });
  }, []);

  useEffect(() => {
    if (!currentSong) {
      setProgress(0);
      setCurrentTime('0:00');
      setDuration('0:00');
    }
  }, [currentSong]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    const dur = audioPlayer.getDuration();
    if (!dur) return;
    audioPlayer.getAudioElement().currentTime = (value / 100) * dur;
    setProgress(value);
  };

  return (
    <div className="flex flex-col items-center gap-1.5 w-full max-w-lg">
      <div className="flex items-center gap-6">
        <button className="text-zinc-500 hover:text-white transition-colors">
          <Shuffle size={16} />
        </button>
        <button
          onClick={onPrevious}
          disabled={!currentSong}
          className="text-zinc-300 hover:text-white hover:scale-110 transition-all p-1 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <SkipBack size={22} fill="currentColor" />
        </button>
        <button
          onClick={onPlayPause}
          disabled={!currentSong}
          className="w-9 h-9 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPlaying
            ? <Pause size={20} fill="currentColor" />
            : <Play size={20} fill="currentColor" className="ml-0.5" />
          }
        </button>
        <button
          onClick={onNext}
          disabled={!currentSong}
          className="text-zinc-300 hover:text-white hover:scale-110 transition-all p-1 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <SkipForward size={22} fill="currentColor" />
        </button>
        <button className="text-zinc-500 hover:text-white transition-colors">
          <Repeat size={16} />
        </button>
      </div>

      <div className="w-full flex items-center gap-2">
        <span className="text-zinc-500 text-[10px] tabular-nums w-8 text-right">{currentTime}</span>
        <div className="relative flex-1 h-1 bg-zinc-800 rounded-full group cursor-pointer">
          <input
            type="range"
            min={0}
            max={100}
            value={progress}
            onChange={handleSeek}
            className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
          />
          <div
            className="h-full bg-accent rounded-full pointer-events-none"
            style={{ width: `${progress}%` }}
          />
          <div
            className="absolute top-1/2 w-3 h-3 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity"
            style={{ left: `${progress}%`, transform: 'translate(-50%, -50%)' }}
          />
        </div>
        <span className="text-zinc-500 text-[10px] tabular-nums w-8">{duration}</span>
      </div>
    </div>
  );
};