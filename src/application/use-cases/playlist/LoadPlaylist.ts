import { IPlaylistRepository } from '../../../domain/repositories/IPlaylistRepository';
import { PlaylistManager } from '../../../domain/services/PlaylistManager';

/**
 * Caso de Uso: Cargar la playlist completa desde la persistencia al inicio.
 */
export class LoadPlaylist {
  constructor(
    private readonly playlistManager: PlaylistManager,
    private readonly playlistRepository: IPlaylistRepository
  ) {}

  public async execute(): Promise<void> {
    const songs = await this.playlistRepository.getAll();
    
    // Hidratamos el servicio de dominio (PlaylistManager)
    this.playlistManager.loadSongs(songs.map(s => ({
      id: s.id,
      title: s.title,
      artist: s.artist,
      duration: s.duration.inSeconds,
      audioPath: s.audioPath,
      createdAt: s.createdAt
    })));
  }
}
