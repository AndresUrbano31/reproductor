import { describe, it, expect } from 'vitest';
import { Song } from '../entities/Song';
import { InvalidSongError } from '../exceptions/DomainExceptions';

describe('Song Entity', () => {
  it('should create a valid song', () => {
    const song = new Song({
      id: '1',
      title: 'Bohemian Rhapsody',
      artist: 'Queen',
      audioPath: 'path/to/song.mp3',
      duration: 354
    });

    expect(song.id).toBe('1');
    expect(song.title).toBe('Bohemian Rhapsody');
    expect(song.artist).toBe('Queen');
    expect(song.audioPath).toBe('path/to/song.mp3');
    expect(song.duration.inSeconds).toBe(354);
    expect(song.duration.formatted).toBe('5:54');
  });

  it('should throw error for empty title', () => {
    expect(() => new Song({
      id: '1',
      title: '',
      artist: 'Artist',
      audioPath: 'path',
      duration: 100
    })).toThrow(InvalidSongError);
  });

  it('should throw error for negative duration', () => {
    expect(() => new Song({
      id: '1',
      title: 'Title',
      artist: 'Artist',
      audioPath: 'path',
      duration: -1
    })).toThrow(InvalidSongError);
  });
});
