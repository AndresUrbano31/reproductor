import { IPlaylistRepository } from '../../../../domain/repositories/IPlaylistRepository';
import { Song } from '../../../../domain/entities/Song';
import { SQLiteConnection } from '../../database/SQLiteConnection';
import { SongPersistenceMapper } from '../mappers/SongPersistenceMapper';
import { RepositoryError } from '../../errors/InfrastructureErrors';

/**
 * Implementación concreta del repositorio usando SQLite y Better-SQLite3.
 * 
 * DESIGN DECISION: Esta clase cumple con el contrato IPlaylistRepository del dominio,
 * pero utiliza detalles técnicos de SQLite (transacciones, mappers, sentencias preparadas).
 */
export class SQLitePlaylistRepository implements IPlaylistRepository {
  private readonly db = SQLiteConnection.getInstance();

  /**
   * Guarda toda la playlist en una única transacción atómica.
   * Útil cuando se reordena la lista en el dominio y se quiere persistir el estado completo.
   */
  public async saveAll(songs: Song[]): Promise<void> {
    try {
      const deleteStmt = this.db.prepare('DELETE FROM songs');
      const insertStmt = this.db.prepare(`
        INSERT INTO songs (id, title, artist, duration, audio_path, created_at, position)
        VALUES (@id, @title, @artist, @duration, @audio_path, @created_at, @position)
      `);

      // Mejoramos la performance y seguridad con una transacción
      const transaction = this.db.transaction((songsToSave: Song[]) => {
        deleteStmt.run();
        songsToSave.forEach((song, index) => {
          insertStmt.run(SongPersistenceMapper.toPersistence(song, index));
        });
      });

      transaction(songs);
    } catch (error) {
      throw new RepositoryError('saveAll', `${error}`);
    }
  }

  /**
   * Carga todas las canciones ordenadas por su posición.
   * Esto permite reconstruir la lista doblemente enlazada con el orden exacto.
   */
  public async getAll(): Promise<Song[]> {
    try {
      const rows = this.db.prepare('SELECT * FROM songs ORDER BY position ASC').all() as any[];
      return rows.map(row => SongPersistenceMapper.toDomain(row));
    } catch (error) {
      throw new RepositoryError('getAll', `${error}`);
    }
  }

  /**
   * Agrega una canción al final de la persistencia.
   */
  public async add(song: Song): Promise<void> {
    try {
      // OPTIMIZACIÓN: Buscamos la posición máxima real para evitar colisiones por "gaps"
      const maxResult = this.db.prepare('SELECT MAX(position) as maxPos FROM songs').get() as { maxPos: number | null };
      const nextPosition = (maxResult.maxPos !== null) ? maxResult.maxPos + 1 : 0;

      const insertStmt = this.db.prepare(`
        INSERT INTO songs (id, title, artist, duration, audio_path, created_at, position)
        VALUES (@id, @title, @artist, @duration, @audio_path, @created_at, @position)
      `);
      
      insertStmt.run(SongPersistenceMapper.toPersistence(song, nextPosition));
    } catch (error) {
      throw new RepositoryError('add', `${error}`);
    }
  }

  /**
   * Elimina una canción por ID. 
   * Nota: No reordenamos posiciones aquí porque el dominio suele mandar un saveAll 
   * tras cambios estructurales complejos.
   */
  public async remove(songId: string): Promise<void> {
    try {
      this.db.prepare('DELETE FROM songs WHERE id = ?').run(songId);
    } catch (error) {
      throw new RepositoryError('remove', `${error}`);
    }
  }
}
