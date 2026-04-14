import { Song } from './Song';
import { DoublyNode } from '../value-objects/DoublyNode';

export class DoublyLinkedPlaylist {
  private head: DoublyNode | null = null;
  private tail: DoublyNode | null = null;
  private size: number = 0;

  get length(): number { return this.size; }
  get headNode(): DoublyNode | null { return this.head; }
  get tailNode(): DoublyNode | null { return this.tail; }

  addAtBeginning(song: Song): void {
    const newNode = new DoublyNode(song);
    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    this.size++;
  }

  addAtEnd(song: Song): void {
    const newNode = new DoublyNode(song);
    if (!this.tail) {
      this.head = this.tail = newNode;
    } else {
      newNode.prev = this.tail;
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.size++;
  }

  addAtPosition(song: Song, index: number): void {
    if (index <= 0) return this.addAtBeginning(song);
    if (index >= this.size) return this.addAtEnd(song);

    let temp = this.head;
    for (let i = 0; i < index; i++) {
      temp = temp!.next;
    }

    const newNode = new DoublyNode(song);
    newNode.next = temp;
    newNode.prev = temp!.prev;
    temp!.prev!.next = newNode;
    temp!.prev = newNode;
    this.size++;
  }

  removeSong(songId: string): void {
    let temp = this.head;
    while (temp) {
      if (temp.song.id === songId) {
        if (temp === this.head) {
          this.head = temp.next;
          if (this.head) this.head.prev = null;
          if (this.size === 1) this.tail = null;
        } else if (temp === this.tail) {
          this.tail = temp.prev;
          if (this.tail) this.tail.next = null;
        } else {
          temp.prev!.next = temp.next;
          temp.next!.prev = temp.prev;
        }
        this.size--;
        break;
      }
      temp = temp.next;
    }
  }

  toArray(): Song[] {
    const songs: Song[] = [];
    let temp = this.head;
    while (temp) {
      songs.push(temp.song);
      temp = temp.next;
    }
    return songs;
  }
}
