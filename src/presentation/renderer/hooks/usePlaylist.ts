import { useState, useEffect, useCallback, useRef } from 'react';
import { playlistClient } from '../services/playlist.client';
import { PlaylistState, SongViewModel } from '../types/view-models';
import { SongDto } from '../../../application/dtos/SongDto';
import { audioPlayer } from '../services/audioPlayer';

export const usePlaylist = () => {
  const [state, setState] = useState<PlaylistState>({
    songs: [],
    currentSong: null,
    loading: true,
    error: null,
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const currentSongRef = useRef<SongViewModel | null>(null);

  useEffect(() => {
    currentSongRef.current = state.currentSong;
  }, [state.currentSong]);

  const sync = useCallback(async (keepCurrentSong = false) => {
    try {
      const songs = await playlistClient.getPlaylist();

      if (keepCurrentSong) {
        setState((prev: PlaylistState) => ({
          ...prev,
          songs: songs as SongViewModel[],
          error: null,
          loading: false,
        }));
      } else {
        const current = await playlistClient.getCurrentSong();
        setState((prev: PlaylistState) => ({
          ...prev,
          songs: songs as SongViewModel[],
          currentSong: current as SongViewModel,
          error: null,
          loading: false,
        }));
        if (current && current.audioPath) {
          audioPlayer.loadAudio((current as any).audioPath);
        }
      }
    } catch (err) {
      setState((prev: PlaylistState) => ({
        ...prev,
        error: 'Error al sincronizar con el reproductor.',
        loading: false,
      }));
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      await playlistClient.loadPlaylist(); // ← carga desde DB primero
      await sync();
    };
    init();
    audioPlayer.onPlay(() => setIsPlaying(true));
    audioPlayer.onPause(() => setIsPlaying(false));
    audioPlayer.onEnd(() => next());
  }, [sync]);

  useEffect(() => {
    if (state.error) {
      const timer = setTimeout(() => {
        setState((prev: PlaylistState) => ({ ...prev, error: null }));
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [state.error]);

  const addSong = async (song: SongDto, position: 'start' | 'end' | number) => {
    setState((prev: PlaylistState) => ({ ...prev, loading: true }));
    try {
      if (position === 'start') await playlistClient.addSongAtBeginning(song);
      else if (position === 'end') await playlistClient.addSongAtEnd(song);
      else await playlistClient.addSongAtPosition(position, song);
      await sync(true);
    } catch (err) {
      setState((prev: PlaylistState) => ({ ...prev, error: 'No se pudo añadir la canción.', loading: false }));
    }
  };

  const removeSong = async (id: string) => {
    try {
      const isCurrentSong = currentSongRef.current?.id === id;

      if (isCurrentSong) {
        audioPlayer.stop();
        setIsPlaying(false);
        setState((prev: PlaylistState) => ({ ...prev, currentSong: null }));
        currentSongRef.current = null;
      }

      await playlistClient.removeSong(id);

      const songs = await playlistClient.getPlaylist();
      setState((prev: PlaylistState) => ({
        ...prev,
        songs: songs as SongViewModel[],
        currentSong: isCurrentSong ? null : prev.currentSong,
      }));
    } catch (err) {
      setState((prev: PlaylistState) => ({ ...prev, error: 'Error al eliminar la canción.' }));
    }
  };

  const selectSong = (song: SongViewModel) => {
    setState((prev: PlaylistState) => ({ ...prev, currentSong: song }));
    currentSongRef.current = song;
    if (song && song.audioPath) {
      audioPlayer.loadAudio(song.audioPath);
      audioPlayer.play();
    }
  };

  const play = async () => {
    if (!currentSongRef.current && state.songs.length > 0) {
      const firstSong = await playlistClient.playNext();
      setState((prev: PlaylistState) => ({
        ...prev,
        currentSong: firstSong as SongViewModel,
      }));
      currentSongRef.current = firstSong as SongViewModel;
      if (firstSong && (firstSong as any).audioPath) {
        audioPlayer.loadAudio((firstSong as any).audioPath);
      }
    }
    audioPlayer.play();
  };

  const pause = () => {
    audioPlayer.pause();
  };

  const togglePlayPause = async () => {
    if (isPlaying) pause();
    else await play();
  };

  const next = async () => {
    try {
      const song = await playlistClient.playNext();
      setState((prev: PlaylistState) => ({ ...prev, currentSong: song as SongViewModel }));
      currentSongRef.current = song as SongViewModel;
      if (song && (song as any).audioPath) {
        audioPlayer.loadAudio((song as any).audioPath);
        audioPlayer.play();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const previous = async () => {
    try {
      const song = await playlistClient.playPrevious();
      setState((prev: PlaylistState) => ({ ...prev, currentSong: song as SongViewModel }));
      currentSongRef.current = song as SongViewModel;
      if (song && (song as any).audioPath) {
        audioPlayer.loadAudio((song as any).audioPath);
        audioPlayer.play();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return {
    ...state,
    isPlaying,
    addSong,
    removeSong,
    selectSong,
    next,
    previous,
    play,
    pause,
    togglePlayPause,
    refresh: sync,
    clearError: () => setState((prev: PlaylistState) => ({ ...prev, error: null })),
  };
};