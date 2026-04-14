import { Song } from '../../../../domain/entities/Song';

/**
 * Mapper de Persistencia.
 * 
 * DESIGN DECISION: SÍ es necesario. Las entidades de dominio tienen estructuras ricas
 * (Value Objects, getters) mientras que SQLite requiere tipos primitivos.
 * Este mapper aísla el esquema de la base de datos de la lógica del negocio.
 */
export class SongPersistenceMapper {
  
  /**
   * Convierte una entidad de dominio a un objeto plano para SQLite.
   */
  public static toPersistence(song: Song, position: number) {
    return {
      id: song.id,
      title: song.title,
      artist: song.artist,
      duration: song.duration.inSeconds,
      audio_path: song.audioPath,
      created_at: song.createdAt.toISOString(),
      position: position
    };
  }

  /**
   * Reconstruye una entidad de dominio a partir de un registro de la base de datos.
   */
  public static toDomain(row: any): Song {
    return new Song({
      id: row.id,
      title: row.title,
      artist: row.artist,
      duration: row.duration,
      audioPath: row.audio_path,
      createdAt: new Date(row.created_at)
    });
  }
}
