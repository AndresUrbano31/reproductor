import { IPlaylistRepository } from '../../../domain/repositories/IPlaylistRepository';
import { PlaylistManager } from '../../../domain/services/PlaylistManager';

/**
 * Caso de Uso: Eliminar una canción por su ID.
 */
export class RemoveSong {
  constructor(
    private readonly playlistManager: PlaylistManager,
    private readonly playlistRepository: IPlaylistRepository
  ) {}

  public async execute(songId: string): Promise<void> {
    this.playlistManager.removeSong(songId);
    
    // Sincronizamos con el repositorio
    await this.playlistRepository.saveAll(this.playlistManager.getPlaylist());
  }
}
