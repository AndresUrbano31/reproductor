import Database from 'better-sqlite3';
import path from 'path';
import { app } from 'electron';
import { DatabaseConnectionError } from '../errors/InfrastructureErrors';

export class SQLiteConnection {
  private static instance: Database.Database | null = null;

  private constructor() {}

  public static getInstance(): Database.Database {
    if (!this.instance) {
      try {
        const userDataPath = app.isReady() ? app.getPath('userData') : '.';
        const dbPath = path.join(userDataPath, 'music_player.db');
        console.log('DB PATH:', dbPath);
        
        this.instance = new Database(dbPath);
        
        this.instance.pragma('journal_mode = DELETE');
        this.instance.pragma('synchronous = FULL');

        this.initializeSchema(this.instance);
      } catch (error) {
        throw new DatabaseConnectionError(`${error}`);
      }
    }
    return this.instance;
  }

  public static checkpoint(): void {
    if (this.instance) {
      this.instance.pragma('wal_checkpoint(TRUNCATE)');
    }
  }

  private static initializeSchema(db: Database.Database): void {
    db.exec(`
      CREATE TABLE IF NOT EXISTS songs (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        artist TEXT NOT NULL,
        duration INTEGER NOT NULL,
        audio_path TEXT NOT NULL,
        created_at TEXT NOT NULL,
        position INTEGER NOT NULL
      );
      
      CREATE INDEX IF NOT EXISTS idx_songs_position ON songs(position);
    `);
  }
}

