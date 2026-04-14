import { Song } from '../entities/Song';

/**
 * @internal 
 * Representa un nodo en la estructura de lista doblemente enlazada.
 * 
 * DESIGN DECISION: Se ubica en 'internal' porque es un detalle técnico estructural.
 * No es un Value Object (es mutable) ni una Entidad (no tiene identidad de negocio).
 */
export class DoublyNode {
  public data: Song;
  public next: DoublyNode | null = null;
  public prev: DoublyNode | null = null;

  constructor(data: Song) {
    this.data = data;
  }
}
