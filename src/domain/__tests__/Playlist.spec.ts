import { describe, it, expect, beforeEach } from 'vitest';
import { Playlist } from '../aggregates/Playlist';
import { Song } from '../entities/Song';
import { PlaylistEmptyError, InvalidPlaylistPositionError } from '../exceptions/DomainExceptions';

describe('Playlist Aggregate (Doubly Linked List)', () => {
  let playlist: Playlist;
  
  const createSong = (id: string, title: string) => new Song({
    id, title, artist: 'Art', duration: 100, audioPath: `/p/${id}`
  });

  const song1 = createSong('1', 'Song 1');
  const song2 = createSong('2', 'Song 2');
  const song3 = createSong('3', 'Song 3');

  beforeEach(() => {
    playlist = new Playlist();
  });

  describe('Inserciones', () => {
    it('debe añadir canciones al inicio y al final correctamente', () => {
      playlist.addFirst(song1);
      playlist.addLast(song2);
      playlist.addFirst(song3);
      
      const arr = playlist.toArray();
      expect(arr[0].id).toBe('3');
      expect(arr[1].id).toBe('1');
      expect(arr[2].id).toBe('2');
      expect(playlist.size()).toBe(3);
    });

    it('debe insertar en una posición específica', () => {
      playlist.addLast(song1); // pos 0
      playlist.addLast(song2); // pos 1
      playlist.insertAt(1, song3);
      
      expect(playlist.toArray()[1].id).toBe('3');
      expect(playlist.size()).toBe(3);
    });

    it('debe fallar al insertar en una posición inválida', () => {
      expect(() => playlist.insertAt(5, song1)).toThrow(InvalidPlaylistPositionError);
    });
  });

  describe('Navegación', () => {
    it('debe navegar hacia adelante correctamente', () => {
      playlist.addLast(song1);
      playlist.addLast(song2);
      
      expect(playlist.next()?.id).toBe('1');
      expect(playlist.next()?.id).toBe('2');
      expect(playlist.next()?.id).toBe('2'); // Último
    });

    it('debe navegar hacia atrás correctamente', () => {
      playlist.addLast(song1);
      playlist.addLast(song2);
      
      playlist.next(); // song 1
      playlist.next(); // song 2
      expect(playlist.previous()?.id).toBe('1');
    });

    it('debe lanzar error al navegar en una playlist vacía', () => {
      expect(() => playlist.next()).toThrow(PlaylistEmptyError);
    });
  });

  describe('Eliminaciones', () => {
    it('debe eliminar por ID y mantener la integridad', () => {
      playlist.addLast(song1);
      playlist.addLast(song2);
      playlist.addLast(song3);
      
      playlist.removeById('2');
      
      const arr = playlist.toArray();
      expect(arr.length).toBe(2);
      expect(arr[0].id).toBe('1');
      expect(arr[1].id).toBe('3');
    });

    it('debe manejar la eliminación del elemento activo', () => {
      playlist.addLast(song1);
      playlist.next(); // current = song1
      playlist.removeById('1');
      
      expect(playlist.getCurrent()).toBeNull();
      expect(playlist.isEmpty()).toBe(true);
    });
  });
});
