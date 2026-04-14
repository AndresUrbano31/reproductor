import { InvalidSongError } from '../exceptions/DomainExceptions';

export class TrackDuration {
  private readonly seconds: number;

  constructor(seconds: number) {
    if (seconds < 0) {
      throw new InvalidSongError('duration', 'La duración no puede ser negativa.');
    }
    this.seconds = seconds;
  }

  get inSeconds(): number {
    return this.seconds;
  }

  get formatted(): string {
    const minutes = Math.floor(this.seconds / 60);
    const secs = Math.floor(this.seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  }
}
