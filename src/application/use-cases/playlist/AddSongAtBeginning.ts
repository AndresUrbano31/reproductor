import { IPlaylistRepository } from '../../../domain/repositories/IPlaylistRepository';
import { PlaylistManager } from '../../../domain/services/PlaylistManager';
import { SongDto } from '../../dtos/SongDto';
import { SongMapper } from '../../mappers/SongMapper';

/**
 * Caso de Uso: Agregar canción al inicio.
 */
export class AddSongAtBeginning {
  constructor(
    private readonly playlistManager: PlaylistManager,
    private readonly playlistRepository: IPlaylistRepository
  ) {}

  public async execute(dto: SongDto): Promise<void> {
    const props = SongMapper.toDomainProps(dto);
    
    // Al añadir al inicio, el orden de toda la lista cambia para el repositorio
    this.playlistManager.addSongAtBeginning(props);
    await this.playlistRepository.saveAll(this.playlistManager.getPlaylist());
  }
}
