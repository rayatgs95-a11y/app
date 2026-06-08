import * as SQLite from 'expo-sqlite';
import { UserFlag } from '../types';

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

export const saveUserFlag = async (flag: UserFlag) => {
  await db.runAsync(
    `INSERT OR REPLACE INTO user_flags (id, user_id, route_id, latitude, longitude, flag_type, note, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [flag.id, flag.user_id, flag.route_id || null, flag.latitude, flag.longitude, flag.flag_type, flag.note || null, flag.created_at]
  );
};

export const deleteUserFlag = async (id: string) => {
  await db.runAsync('DELETE FROM user_flags WHERE id = ?', [id]);
};

export const loadUserFlags = async (userId: string): Promise<UserFlag[]> => {
  return await db.getAllAsync<UserFlag>('SELECT * FROM user_flags WHERE user_id = ?', [userId]);
};
