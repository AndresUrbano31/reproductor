import { IPlaylistRepository } from '../../../domain/repositories/IPlaylistRepository';
import { PlaylistManager } from '../../../domain/services/PlaylistManager';
import { SongDto } from '../../dtos/SongDto';
import { SongMapper } from '../../mappers/SongMapper';

/**
 * Caso de Uso: Insertar canción en una posición específica.
 */
export class AddSongAtPosition {
  constructor(
    private readonly playlistManager: PlaylistManager,
    private readonly playlistRepository: IPlaylistRepository
  ) {}

  public async execute(index: number, dto: SongDto): Promise<void> {
    const props = SongMapper.toDomainProps(dto);
    
    this.playlistManager.addSongAtPosition(index, props);
    await this.playlistRepository.saveAll(this.playlistManager.getPlaylist());
  }
}
