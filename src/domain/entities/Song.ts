import { SongId } from '../value-objects/SongId';
import { AudioPath } from '../value-objects/AudioPath';
import { TrackDuration } from '../value-objects/TrackDuration';
import { InvalidSongError } from '../exceptions/DomainExceptions';

export interface SongProps {
  id: string;
  title: string;
  artist: string;
  duration: number; // en segundos
  audioPath: string;
  createdAt?: Date;
}

/**
 * Entidad Song: Representa una canción con identidad única.
 * 
 * DESIGN DECISION: Se usan Value Objects para asegurar que los datos
 * críticos (ID, Ruta, Duración) sean siempre válidos según las reglas de negocio.
 */
export class Song {
  private readonly _id: SongId;
  private readonly _title: string;
  private readonly _artist: string;
  private readonly _duration: TrackDuration;
  private readonly _audioPath: AudioPath;
  private readonly _createdAt: Date;

  constructor(props: SongProps) {
    this._id = new SongId(props.id);
    
    if (!props.title || props.title.trim().length === 0) {
      throw new InvalidSongError('title', 'El título es obligatorio.');
    }
    
    this._title = props.title.trim();
    this._artist = props.artist?.trim() || 'Artista Desconocido';
    this._duration = new TrackDuration(props.duration);
    this._audioPath = new AudioPath(props.audioPath);
    this._createdAt = props.createdAt || new Date();
  }

  // Getters para lectura (Encapsulación real)
  get id(): string { return this._id.getValue(); }
  get title(): string { return this._title; }
  get artist(): string { return this._artist; }
  get duration(): TrackDuration { return this._duration; }
  get audioPath(): string { return this._audioPath.getValue(); }
  get createdAt(): Date { return this._createdAt; }

  /**
   * Las entidades se comparan por su identidad (ID), no por sus atributos.
   */
  public equals(other: Song): boolean {
    if (!(other instanceof Song)) return false;
    return this.id === other.id;
  }
}
