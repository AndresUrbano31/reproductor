import { PlaylistManager } from '../../../domain/services/PlaylistManager';
import { SongDto } from '../../dtos/SongDto';
import { SongMapper } from '../../mappers/SongMapper';

/**
 * Caso de Uso: Obtener la lista completa de canciones en formato DTO.
 */
export class GetPlaylist {
  constructor(private readonly playlistManager: PlaylistManager) {}

  public execute(): SongDto[] {
    const songs = this.playlistManager.getPlaylist();
    return songs.map(song => SongMapper.toDto(song));
  }
}
