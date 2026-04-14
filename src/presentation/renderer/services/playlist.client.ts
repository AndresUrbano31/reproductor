import { SongDto } from '../../../application/dtos/SongDto';

/**
 * Servicio Cliente: PlaylistClient
 * 
 * DESIGN DECISION: Encapsula el acceso a 'window.playlistAPI'.
 * Actúa como un SDK interno para React, permitiendo que los componentes
 * no dependan directamente de la API global inyectada por Electron.
 */
class PlaylistClient {
  
  public async getPlaylist(): Promise<SongDto[]> {
    return window.playlistAPI.getPlaylist();
  }

  public async getCurrentSong(): Promise<SongDto | null> {
    return window.playlistAPI.getCurrentSong();
  }

  public async addSongAtBeginning(song: SongDto): Promise<boolean> {
    return window.playlistAPI.addSongAtBeginning(song);
  }

  public async addSongAtEnd(song: SongDto): Promise<boolean> {
    return window.playlistAPI.addSongAtEnd(song);
  }

  public async addSongAtPosition(index: number, song: SongDto): Promise<boolean> {
    return window.playlistAPI.addSongAtPosition(index, song);
  }

  public async removeSong(id: string): Promise<boolean> {
    return window.playlistAPI.removeSong(id);
  }

  public async playNext(): Promise<SongDto | null> {
    return window.playlistAPI.playNext();
  }

  public async playPrevious(): Promise<SongDto | null> {
    return window.playlistAPI.playPrevious();
  }

  public async loadPlaylist(): Promise<boolean> {
    return window.playlistAPI.loadPlaylist();
  }

  public async loadTestSongs(): Promise<boolean> {
    return window.playlistAPI.loadTestSongs();
  }
}

export const playlistClient = new PlaylistClient();
