import { IPlaylistRepository } from '../../../domain/repositories/IPlaylistRepository';
import { PlaylistManager } from '../../../domain/services/PlaylistManager';
import { SongDto } from '../../dtos/SongDto';
import { SongMapper } from '../../mappers/SongMapper';

/**
 * Caso de Uso: Agregar canción al final.
 */
export class AddSongAtEnd {
  constructor(
    private readonly playlistManager: PlaylistManager,
    private readonly playlistRepository: IPlaylistRepository
  ) {}

  public async execute(dto: SongDto): Promise<void> {
    const props = SongMapper.toDomainProps(dto);
    
    // 1. Actualizar el dominio en memoria (sesión activa)
    this.playlistManager.addSongAtEnd(props);
    
    // 2. Persistir en infraestructura
    const currentPlaylist = this.playlistManager.getPlaylist();
    await this.playlistRepository.saveAll(currentPlaylist);
  }
}
