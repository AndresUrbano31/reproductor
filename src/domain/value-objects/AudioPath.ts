import { InvalidSongError } from '../exceptions/DomainExceptions';

export class AudioPath {
  private readonly value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new InvalidSongError('audioPath', 'La ruta del audio no puede estar vacía.');
    }
    this.value = value;
  }

  public getValue(): string {
    return this.value;
  }
}
