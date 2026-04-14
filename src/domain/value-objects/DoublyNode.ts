import { Song } from '../entities/Song';

export class DoublyNode {
  public song: Song;
  public next: DoublyNode | null = null;
  public prev: DoublyNode | null = null;

  constructor(song: Song) {
    this.song = song;
  }
}
