import { PlaylistManager } from '../../../domain/services/PlaylistManager';
import { SongDto } from '../../dtos/SongDto';
import { SongMapper } from '../../mappers/SongMapper';

/**
 * Caso de Uso: Obtener la canción que suena actualmente.
 */
export class GetCurrentSong {
  constructor(private readonly playlistManager: PlaylistManager) {}

  public execute(): SongDto | null {
    const song = this.playlistManager.getCurrentSong();
    return song ? SongMapper.toDto(song) : null;
  }
}
