import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseSync('routeready.db');

export const initDb = async () => {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    
    CREATE TABLE IF NOT EXISTS user_progress (
      id TEXT PRIMARY KEY NOT NULL,
      user_id TEXT NOT NULL,
      route_id TEXT NOT NULL,
      status TEXT CHECK(status IN ('not_started', 'in_progress', 'completed')) DEFAULT 'not_started',
      last_accessed_at TEXT NOT NULL,
      completion_date TEXT
    );

    CREATE TABLE IF NOT EXISTS user_flags (
      id TEXT PRIMARY KEY NOT NULL,
      user_id TEXT NOT NULL,
      route_id TEXT,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      flag_type TEXT CHECK(flag_type IN ('tricky_spot', 'revision_needed', 'good_to_go')) NOT NULL,
      note TEXT,
      created_at TEXT NOT NULL
    );
  `);
};
