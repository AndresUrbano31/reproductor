import { SongDto } from '../../application/dtos/SongDto';

export interface IPlaylistAPI {
  addSongAtBeginning: (song: SongDto) => Promise<boolean>;
  addSongAtEnd: (song: SongDto) => Promise<boolean>;
  addSongAtPosition: (index: number, song: SongDto) => Promise<boolean>;
  removeSong: (id: string) => Promise<boolean>;
  playNext: () => Promise<SongDto | null>;
  playPrevious: () => Promise<SongDto | null>;
  getCurrentSong: () => Promise<SongDto | null>;
  getPlaylist: () => Promise<SongDto[]>;
  loadPlaylist: () => Promise<boolean>;
  loadTestSongs: () => Promise<boolean>;
  openFileDialog: () => Promise<string[]>;
  addFile: (filePath: string) => Promise<SongDto>;
}

declare global {
  interface Window {
    playlistAPI: IPlaylistAPI;
  }
}