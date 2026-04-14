/**
 * Script para agregar canciones de prueba a la base de datos
 * Ejecutar: npm run test-songs (después de agregarlo a package.json)
 */

const Database = require('better-sqlite3');
const path = require('path');

// Conectar a la base de datos
const dbPath = path.join(process.cwd(), 'music_player.db');
const db = new Database(dbPath);

// Crear tabla si no existe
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

// Datos de prueba
const testSongs = [
  {
    id: '1',
    title: 'Imagine',
    artist: 'John Lennon',
    duration: 183,
    audio_path: 'C:\\Music\\imagine.mp3',
    created_at: new Date().toISOString(),
    position: 0
  },
  {
    id: '2',
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    duration: 354,
    audio_path: 'C:\\Music\\bohemian.mp3',
    created_at: new Date().toISOString(),
    position: 1
  },
  {
    id: '3',
    title: 'Stairway to Heaven',
    artist: 'Led Zeppelin',
    duration: 482,
    audio_path: 'C:\\Music\\stairway.mp3',
    created_at: new Date().toISOString(),
    position: 2
  },
  {
    id: '4',
    title: 'Hotel California',
    artist: 'Eagles',
    duration: 391,
    audio_path: 'C:\\Music\\hotel.mp3',
    created_at: new Date().toISOString(),
    position: 3
  }
];

try {
  // Limpiar canciones anteriores
  db.exec('DELETE FROM songs');
  
  // Insertar canciones de prueba
  const insertStmt = db.prepare(`
    INSERT INTO songs (id, title, artist, duration, audio_path, created_at, position)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  
  testSongs.forEach(song => {
    insertStmt.run(song.id, song.title, song.artist, song.duration, song.audio_path, song.created_at, song.position);
    console.log(`✓ Agregada: ${song.title} - ${song.artist} (${Math.floor(song.duration / 60)}:${(song.duration % 60).toString().padStart(2, '0')})`);
  });
  
  console.log('\n✅ Canciones de prueba agregadas exitosamente');
  console.log(`📊 Total: ${testSongs.length} canciones`);
} catch (error) {
  console.error('❌ Error:', error.message);
} finally {
  db.close();
}
