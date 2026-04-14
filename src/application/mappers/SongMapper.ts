import { Song } from '../../domain/entities/Song';
import { SongDto } from '../dtos/SongDto';

/**
 * Mapper para convertir entre el dominio y el mundo exterior (DTOs).
 * Asegura que la capa de aplicación no exponga las entrañas del dominio.
 */
export class SongMapper {
  public static toDto(song: Song): SongDto {
    return {
      id: song.id,
      title: song.title,
      artist: song.artist,
      duration: song.duration.inSeconds,
      audioPath: song.audioPath,
      createdAt: song.createdAt.toISOString(),
      durationFormatted: song.duration.formatted,
    };
  }

  public static toDomainProps(dto: SongDto) {
    return {
      id: dto.id,
      title: dto.title,
      artist: dto.artist,
      duration: dto.duration,
      audioPath: dto.audioPath,
      createdAt: dto.createdAt ? new Date(dto.createdAt) : undefined,
    };
  }
}
