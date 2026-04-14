import { InvalidSongError } from '../exceptions/DomainExceptions';

export class SongId {
  private readonly value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new InvalidSongError('id', 'El ID no puede estar vacío.');
    }
    this.value = value;
  }

  public getValue(): string {
    return this.value;
  }

  public equals(other: SongId): boolean {
    return this.value === other.getValue();
  }
}
