import { Song } from '../entities/Song';

export interface IPlaylistRepository {
  saveAll(songs: Song[]): Promise<void>;
  getAll(): Promise<Song[]>;
  add(song: Song): Promise<void>;
  remove(songId: string): Promise<void>;
}
