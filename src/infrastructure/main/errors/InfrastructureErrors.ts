/**
 * Errores específicos de la capa de infraestructura.
 * Permiten diferenciar fallos técnicos (Base de datos, Red) de fallos de lógica de negocio.
 */

export class InfrastructureError extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
    Object.setPrototypeOf(this, InfrastructureError.prototype);
  }
}

export class DatabaseConnectionError extends InfrastructureError {
  constructor(message: string) {
    super(`Error de Conexión: ${message}`);
    Object.setPrototypeOf(this, DatabaseConnectionError.prototype);
  }
}

export class RepositoryError extends InfrastructureError {
  constructor(operation: string, details: string) {
    super(`Error en operación de repositorio [${operation}]: ${details}`);
    Object.setPrototypeOf(this, RepositoryError.prototype);
  }
}
