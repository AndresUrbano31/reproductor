import { app, BrowserWindow } from 'electron';
import * as path from 'path';
import { PlaylistManager } from './domain/services/PlaylistManager';
import { SQLitePlaylistRepository } from './infrastructure/main/persistence/repositories/SQLitePlaylistRepository';
import { registerPlaylistIpcHandlers } from './infrastructure/main/ipc/PlaylistIpcHandlers';
import { SQLiteConnection } from './infrastructure/main/database/SQLiteConnection';

async function createWindow() {
  const playlistManager = new PlaylistManager();
  const repository = new SQLitePlaylistRepository();

  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    show: false,
    backgroundColor: '#09090b',
    webPreferences: {
      preload: path.join(process.cwd(), 'dist/infrastructure/preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      webSecurity: false,
    },
  });

  registerPlaylistIpcHandlers(playlistManager, repository);

  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.once('ready-to-show', () => mainWindow.show());
}

app.whenReady().then(createWindow);

app.on('before-quit', () => {
  SQLiteConnection.checkpoint();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});