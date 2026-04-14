import { PlaylistManager } from '../../../domain/services/PlaylistManager';
import { SongDto } from '../../dtos/SongDto';
import { SongMapper } from '../../mappers/SongMapper';

/**
 * Caso de Uso: Retroceder a la canción anterior en la sesión activa.
 */
export class PlayPreviousSong {
  constructor(private readonly playlistManager: PlaylistManager) {}

  public execute(): SongDto | null {
    const song = this.playlistManager.playPrevious();
    return song ? SongMapper.toDto(song) : null;
  }
}
