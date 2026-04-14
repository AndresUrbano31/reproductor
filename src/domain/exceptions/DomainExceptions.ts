/**
 * Excepciones base de dominio para el reproductor de música.
 * Permiten que el negocio comunique errores específicos sin depender de la infraestructura.
 */

export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
    // Necesario en TS para que instanceof funcione correctamente con errores personalizados
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class InvalidSongError extends DomainError {
  constructor(property: string, info: string) {
    super(`Error en canción: La propiedad '${property}' es inválida. ${info}`);
    Object.setPrototypeOf(this, InvalidSongError.prototype);
  }
}

export class PlaylistEmptyError extends DomainError {
  constructor() {
    super("La playlist está vacía.");
    Object.setPrototypeOf(this, PlaylistEmptyError.prototype);
  }
}

export class InvalidPlaylistPositionError extends DomainError {
  constructor(index: number, size: number) {
    super(`Posición ${index} inválida para una playlist de tamaño ${size}.`);
    Object.setPrototypeOf(this, InvalidPlaylistPositionError.prototype);
  }
}

export class SongNotFoundError extends DomainError {
  constructor(id: string) {
    super(`La canción con ID ${id} no fue encontrada en la playlist.`);
    Object.setPrototypeOf(this, SongNotFoundError.prototype);
  }
}
