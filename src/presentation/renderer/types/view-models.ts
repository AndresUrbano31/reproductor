import { SongDto } from '../../../application/dtos/SongDto';

/**
 * ViewModel para canciones en la UI.
 * Adapta el DTO de la aplicación a las necesidades de visualización.
 */
export interface SongViewModel extends SongDto {
  isActive?: boolean;
  isPlaying?: boolean;
}

/**
 * Estado general de la Playlist en el Renderer.
 */
export interface PlaylistState {
  songs: SongViewModel[];
  currentSong: SongViewModel | null;
  loading: boolean;
  error: string | null;
}

/**
 * Resultado de acciones de la playlist para feedback visual.
 */
export interface PlaylistActionResult {
  success: boolean;
  message: string;
}
