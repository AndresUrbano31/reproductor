import React, { useEffect, useRef } from 'react';
import { Music } from 'lucide-react';
import { SongViewModel } from '../../types/view-models';
import { audioPlayer } from '../../services/audioPlayer';

interface NowPlayingProps {
  song: SongViewModel | null;
  isPlaying?: boolean;
}

export const NowPlaying: React.FC<NowPlayingProps> = ({ song, isPlaying }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const contextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const audio = audioPlayer.getAudioElement();
    if (!audio) return;

    if (!contextRef.current) {
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      const source = ctx.createMediaElementSource(audio);
      source.connect(analyser);
      analyser.connect(ctx.destination);
      contextRef.current = ctx;
      analyserRef.current = analyser;
    }

    const canvas = canvasRef.current;
    if (!canvas || !analyserRef.current) return;
    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;

    const analyser = analyserRef.current;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);
      ctx2d.clearRect(0, 0, canvas.width, canvas.height);
      const barWidth = (canvas.width / bufferLength) * 2;
      let x = 0;
      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * canvas.height;
        ctx2d.fillStyle = `rgba(139, 92, 246, 0.9)`;
        ctx2d.fillRect(x, canvas.height - barHeight, barWidth - 1, barHeight);
        x += barWidth;
      }
    };

    if (isPlaying) {
      contextRef.current?.resume();
      draw();
    } else {
      cancelAnimationFrame(animationRef.current);
      ctx2d.clearRect(0, 0, canvas.width, canvas.height);
    }

    return () => cancelAnimationFrame(animationRef.current);
  }, [isPlaying, song]);

  return (
    <div className="flex items-center gap-4">
      <div className="relative w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center text-accent ring-1 ring-accent/20 shadow-lg overflow-hidden">
        {isPlaying
          ? <canvas ref={canvasRef} width={56} height={56} className="absolute inset-0" />
          : <Music size={24} />
        }
      </div>
      <div className="flex flex-col min-w-0">
        <span className="text-white font-semibold truncate text-sm leading-tight">
          {song?.title || 'No hay nada seleccionado'}
        </span>
        <span className="text-zinc-500 text-xs truncate">
          {song?.artist || 'Reproductor listo'}
        </span>
      </div>
    </div>
  );
};