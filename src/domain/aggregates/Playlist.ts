import { Song } from '../entities/Song';
import { DoublyNode } from '../internal/DoublyNode';
import { 
  PlaylistEmptyError, 
  InvalidPlaylistPositionError, 
  SongNotFoundError 
} from '../exceptions/DomainExceptions';

/**
 * Agregado Playlist: Corazón de la lógica de negocio del reproductor.
 * 
 * DESIGN DECISION: Es el Aggregate Root. Gestiona la integridad técnica de la
 * lista doblemente enlazada y asegura que las operaciones de negocio sean consistentes.
 */
export class Playlist {
  private head: DoublyNode | null = null;
  private tail: DoublyNode | null = null;
  private current: DoublyNode | null = null;
  private _length: number = 0;

  get length(): number { return this._length; }

  public addFirst(song: Song): void {
    const newNode = new DoublyNode(song);
    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    this._length++;
  }

  public addLast(song: Song): void {
    const newNode = new DoublyNode(song);
    if (!this.tail) {
      this.head = this.tail = newNode;
    } else {
      newNode.prev = this.tail;
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this._length++;
  }

  public insertAt(index: number, song: Song): void {
    if (index < 0 || index > this._length) {
      throw new InvalidPlaylistPositionError(index, this._length);
    }
    
    if (index === 0) return this.addFirst(song);
    if (index === this._length) return this.addLast(song);

    let temp = this.getNodeAt(index);
    const newNode = new DoublyNode(song);
    
    newNode.next = temp;
    newNode.prev = temp!.prev;
    temp!.prev!.next = newNode;
    temp!.prev = newNode;
    this._length++;
  }

  public removeById(id: string): void {
    let temp = this.head;
    while (temp) {
      if (temp.data.id === id) {
        this.removeNode(temp);
        return;
      }
      temp = temp.next;
    }
    throw new SongNotFoundError(id);
  }

  public removeAt(index: number): void {
    if (index < 0 || index >= this._length) {
      throw new InvalidPlaylistPositionError(index, this._length);
    }
    const node = this.getNodeAt(index);
    if (node) this.removeNode(node);
  }

  public next(): Song | null {
    if (this.isEmpty()) throw new PlaylistEmptyError();
    
    if (!this.current) {
      this.current = this.head;
    } else if (this.current.next) {
      this.current = this.current.next;
    }
    
    return this.current?.data || null;
  }

  public previous(): Song | null {
    if (this.isEmpty()) throw new PlaylistEmptyError();
    
    if (!this.current) {
      this.current = this.tail;
    } else if (this.current.prev) {
      this.current = this.current.prev;
    }
    
    return this.current?.data || null;
  }

  public getCurrent(): Song | null {
    return this.current?.data || null;
  }

  public toArray(): Song[] {
    const songs: Song[] = [];
    let temp = this.head;
    while (temp) {
      songs.push(temp.data);
      temp = temp.next;
    }
    return songs;
  }

  public isEmpty(): boolean {
    return this._length === 0;
  }

  public size(): number {
    return this._length;
  }

  public findById(id: string): Song | null {
    let temp = this.head;
    while (temp) {
      if (temp.data.id === id) return temp.data;
      temp = temp.next;
    }
    return null;
  }

  /**
   * Métodos privados de soporte para la integridad estructural
   */
  
  private getNodeAt(index: number): DoublyNode | null {
    if (index < 0 || index >= this._length) return null;

    let temp: DoublyNode | null;
    
    // OPTIMIZACIÓN: Si el índice está en la segunda mitad, empezamos desde el final (tail)
    if (index > this._length / 2) {
      temp = this.tail;
      for (let i = this._length - 1; i > index; i--) {
        temp = temp?.prev || null;
      }
    } else {
      temp = this.head;
      for (let i = 0; i < index; i++) {
        temp = temp?.next || null;
      }
    }
    
    return temp;
  }

  private removeNode(node: DoublyNode): void {
    // 1. Gestionar el puntero de reproducción actual (current)
    if (node === this.current) {
      this.current = node.next || node.prev;
    }

    // 2. Desvincular de los nodos adyacentes
    if (node.prev) {
      node.prev.next = node.next;
    }
    if (node.next) {
      node.next.prev = node.prev;
    }

    // 3. Actualizar los límites de la lista (head y tail)
    if (node === this.head) {
      this.head = node.next;
    }
    if (node === this.tail) {
      this.tail = node.prev;
    }

    this._length--;
    
    // 4. Limpieza total si la lista queda vacía
    if (this._length === 0) {
      this.head = this.tail = this.current = null;
    }
  }
}
