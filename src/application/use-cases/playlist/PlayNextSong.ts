import { PlaylistManager } from '../../../domain/services/PlaylistManager';
import { SongDto } from '../../dtos/SongDto';
import { SongMapper } from '../../mappers/SongMapper';

/**
 * Caso de Uso: Avanzar a la siguiente canción en la sesión activa.
 */
export class PlayNextSong {
  constructor(private readonly playlistManager: PlaylistManager) {}

  public execute(): SongDto | null {
    const song = this.playlistManager.playNext();
    return song ? SongMapper.toDto(song) : null;
  }
}
