import { ipcMain, dialog } from 'electron';
import path from 'path';
import { PlaylistManager } from '../../../domain/services/PlaylistManager';
import { IPlaylistRepository } from '../../../domain/repositories/IPlaylistRepository';
import { AddSongAtBeginning } from '../../../application/use-cases/playlist/AddSongAtBeginning';
import { AddSongAtEnd } from '../../../application/use-cases/playlist/AddSongAtEnd';
import { AddSongAtPosition } from '../../../application/use-cases/playlist/AddSongAtPosition';
import { RemoveSong } from '../../../application/use-cases/playlist/RemoveSong';
import { PlayNextSong } from '../../../application/use-cases/playlist/PlayNextSong';
import { PlayPreviousSong } from '../../../application/use-cases/playlist/PlayPreviousSong';
import { GetCurrentSong } from '../../../application/use-cases/playlist/GetCurrentSong';
import { GetPlaylist } from '../../../application/use-cases/playlist/GetPlaylist';
import { LoadPlaylist } from '../../../application/use-cases/playlist/LoadPlaylist';
import { SongDto } from '../../../application/dtos/SongDto';

export const registerPlaylistIpcHandlers = (
  playlistManager: PlaylistManager,
  repository: IPlaylistRepository
) => {
  const addBeginningUC = new AddSongAtBeginning(playlistManager, repository);
  const addEndUC = new AddSongAtEnd(playlistManager, repository);
  const addPositionUC = new AddSongAtPosition(playlistManager, repository);
  const removeUC = new RemoveSong(playlistManager, repository);
  const nextUC = new PlayNextSong(playlistManager);
  const prevUC = new PlayPreviousSong(playlistManager);
  const currentUC = new GetCurrentSong(playlistManager);
  const playlistUC = new GetPlaylist(playlistManager);
  const loadUC = new LoadPlaylist(playlistManager, repository);

  ipcMain.handle('playlist:add-song-at-beginning', async (_, dto: SongDto) => {
    await addBeginningUC.execute(dto);
    return true;
  });

  ipcMain.handle('playlist:add-song-at-end', async (_, dto: SongDto) => {
    await addEndUC.execute(dto);
    return true;
  });

  ipcMain.handle('playlist:add-song-at-position', async (_, { index, songData }: { index: number, songData: SongDto }) => {
    await addPositionUC.execute(index, songData);
    return true;
  });

  ipcMain.handle('playlist:remove-song', async (_, songId: string) => {
    await removeUC.execute(songId);
    return true;
  });

  ipcMain.handle('playlist:play-next', async () => {
    return nextUC.execute();
  });

  ipcMain.handle('playlist:play-previous', async () => {
    return prevUC.execute();
  });

  ipcMain.handle('playlist:get-current-song', async () => {
    return currentUC.execute();
  });

  ipcMain.handle('playlist:get-playlist', async () => {
    return playlistUC.execute();
  });

  ipcMain.handle('playlist:load-playlist', async () => {
    const dbSongs = await repository.getAll();
    console.log('Canciones en DB al cargar:', dbSongs.length);

    if (dbSongs.length === 0) {
      const audioDir = path.join(process.cwd(), 'public', 'audio');
      const testSongs: SongDto[] = [
        {
          id: 'test-1',
          title: 'Yellow',
          artist: 'Coldplay',
          duration: 267,
          audioPath: path.join(audioDir, 'Coldplay - Yellow (Official Video).mp3'),
        },
        {
          id: 'test-2',
          title: 'Sign of the Times',
          artist: 'Harry Styles',
          duration: 340,
          audioPath: path.join(audioDir, 'Harry Styles - Sign of the Times (Official Video).mp3'),
        },
        {
          id: 'test-3',
          title: 'Someone You Loved',
          artist: 'Lewis Capaldi',
          duration: 182,
          audioPath: path.join(audioDir, 'Lewis Capaldi - Someone You Loved.mp3'),
        },
        {
          id: 'test-4',
          title: 'No Hay Nadie Más',
          artist: 'Sebastián Yatra',
          duration: 213,
          audioPath: path.join(audioDir, 'Sebastián Yatra - No Hay Nadie Más (Official Video).mp3'),
        },
      ];
      for (const song of testSongs) {
        await addEndUC.execute(song);
      }
    } else {
      await loadUC.execute();
    }
    return true;
  });

  ipcMain.handle('playlist:load-test-songs', async () => {
    const audioDir = path.join(process.cwd(), 'public', 'audio');
    const testSongs: SongDto[] = [
      {
        id: 'test-1',
        title: 'Yellow',
        artist: 'Coldplay',
        duration: 267,
        audioPath: path.join(audioDir, 'Coldplay - Yellow (Official Video).mp3'),
      },
      {
        id: 'test-2',
        title: 'Sign of the Times',
        artist: 'Harry Styles',
        duration: 340,
        audioPath: path.join(audioDir, 'Harry Styles - Sign of the Times (Official Video).mp3'),
      },
      {
        id: 'test-3',
        title: 'Someone You Loved',
        artist: 'Lewis Capaldi',
        duration: 182,
        audioPath: path.join(audioDir, 'Lewis Capaldi - Someone You Loved.mp3'),
      },
      {
        id: 'test-4',
        title: 'No Hay Nadie Más',
        artist: 'Sebastián Yatra',
        duration: 213,
        audioPath: path.join(audioDir, 'Sebastián Yatra - No Hay Nadie Más (Official Video).mp3'),
      },
    ];

    const currentPlaylist = await playlistUC.execute();
    for (const song of currentPlaylist) {
      await removeUC.execute(song.id);
    }
    for (const song of testSongs) {
      await addEndUC.execute(song);
    }
    return true;
  });

  ipcMain.handle('playlist:open-file-dialog', async () => {
    const result = await dialog.showOpenDialog({
      title: 'Seleccionar archivos de audio',
      filters: [{ name: 'Audio', extensions: ['mp3', 'wav', 'flac', 'ogg', 'm4a'] }],
      properties: ['openFile', 'multiSelections'],
    });
    return result.filePaths;
  });

  ipcMain.handle('playlist:add-file', async (_, filePath: string) => {
    console.log('Agregando archivo:', filePath);

    const fileName = path.basename(filePath, path.extname(filePath));
    const parts = fileName.split(' - ');
    const artist = parts.length > 1 ? parts[0].trim() : 'Desconocido';
    const title = parts.length > 1 ? parts[1].trim() : fileName;

    let duration = 0;
    try {
      const { parseFile } = await import('music-metadata');
      const metadata = await parseFile(filePath);
      duration = Math.floor(metadata.format.duration || 0);
    } catch (e) {
      console.warn('No se pudo leer metadata:', e);
    }

    const song: SongDto = {
      id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title,
      artist,
      duration,
      audioPath: filePath,
    };

    await addEndUC.execute(song);
    console.log('Canción guardada:', song.title);

    const dbSongs = await repository.getAll();
    console.log('Total en DB:', dbSongs.length);

    return song;
  });
};