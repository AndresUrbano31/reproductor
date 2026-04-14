import { Playlist } from '../aggregates/Playlist';
import { Song, SongProps } from '../entities/Song';

/**
 * Servicio de Dominio: PlaylistManager
 * 
 * DESIGN DECISION: Actúa como el controlador de la sesión de reproducción actual.
 * Proporciona una interfaz simplificada para la capa de aplicación, asegurando
 * que el estado de la playlist activa se mantenga coherente.
 * 
 * Se ubica en 'domain/services' porque coordina el comportamiento del reproductor
 * (navegación y gestión de lista) sin acoplarse a persistencia o UI.
 */
export class PlaylistManager {
  private activePlaylist: Playlist;

  constructor() {
    this.activePlaylist = new Playlist();
  }

  public addSongAtBeginning(songProps: SongProps): void {
    const song = new Song(songProps);
    this.activePlaylist.addFirst(song);
  }

  public addSongAtEnd(songProps: SongProps): void {
    const song = new Song(songProps);
    this.activePlaylist.addLast(song);
  }

  public addSongAtPosition(index: number, songProps: SongProps): void {
    const song = new Song(songProps);
    this.activePlaylist.insertAt(index, song);
  }

  public removeSong(id: string): void {
    this.activePlaylist.removeById(id);
  }

  public playNext(): Song | null {
    return this.activePlaylist.next();
  }

  public playPrevious(): Song | null {
    return this.activePlaylist.previous();
  }

  public getCurrentSong(): Song | null {
    return this.activePlaylist.getCurrent();
  }

  public getPlaylist(): Song[] {
    return this.activePlaylist.toArray();
  }

  /**
   * Carga una lista completa de canciones en la playlist activa.
   * Útil para inicializar el estado desde la base de datos o una carpeta local.
   */
  public loadSongs(songsData: SongProps[]): void {
    this.activePlaylist = new Playlist();
    for (const data of songsData) {
      this.activePlaylist.addLast(new Song(data));
    }
  }
}
