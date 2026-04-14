import { contextBridge, ipcRenderer } from 'electron';
import { SongDto } from '../../application/dtos/SongDto';
import { IPlaylistAPI } from '../../shared/interfaces/IPlaylistAPI';

const playlistAPI: IPlaylistAPI = {
  addSongAtBeginning: (song: SongDto) =>
    ipcRenderer.invoke('playlist:add-song-at-beginning', song),
  addSongAtEnd: (song: SongDto) =>
    ipcRenderer.invoke('playlist:add-song-at-end', song),
  addSongAtPosition: (index: number, song: SongDto) =>
    ipcRenderer.invoke('playlist:add-song-at-position', { index, songData: song }),
  removeSong: (id: string) =>
    ipcRenderer.invoke('playlist:remove-song', id),
  playNext: () =>
    ipcRenderer.invoke('playlist:play-next'),
  playPrevious: () =>
    ipcRenderer.invoke('playlist:play-previous'),
  getCurrentSong: () =>
    ipcRenderer.invoke('playlist:get-current-song'),
  getPlaylist: () =>
    ipcRenderer.invoke('playlist:get-playlist'),
  loadPlaylist: () =>
    ipcRenderer.invoke('playlist:load-playlist'),
  loadTestSongs: () =>
    ipcRenderer.invoke('playlist:load-test-songs'),
  openFileDialog: () =>
    ipcRenderer.invoke('playlist:open-file-dialog'),
  addFile: (filePath: string) =>
    ipcRenderer.invoke('playlist:add-file', filePath),
};

contextBridge.exposeInMainWorld('playlistAPI', playlistAPI);