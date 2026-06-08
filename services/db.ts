import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseSync('routeready.db');

export const initDb = async () => {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS user_flags (
      id TEXT PRIMARY KEY NOT NULL,
      route_id TEXT NOT NULL,
      waypoint_index INTEGER NOT NULL,
      note TEXT,
      category TEXT,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS user_progress (
      route_id TEXT PRIMARY KEY NOT NULL,
      completed INTEGER DEFAULT 0,
      score INTEGER DEFAULT 0,
      watched_videos TEXT
    );
  `);
};
