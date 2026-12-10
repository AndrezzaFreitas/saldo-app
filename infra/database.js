import * as SQLite from 'expo-sqlite';
import { DEFAULT_CATEGORIES } from './defaultCategories';

let databasePromise;

export function getDatabase() {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync('saldo.db').then(async (db) => {
      await db.execAsync(`
        PRAGMA journal_mode = WAL;
        PRAGMA foreign_keys = ON;
        CREATE TABLE IF NOT EXISTS categories (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
          color TEXT NOT NULL,
          UNIQUE(name, type)
        );
        CREATE TABLE IF NOT EXISTS transactions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          description TEXT NOT NULL,
          type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
          category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
          amount REAL NOT NULL CHECK (amount > 0),
          date TEXT NOT NULL
        );
      `);

      for (const category of DEFAULT_CATEGORIES) {
        await db.runAsync(
          'INSERT OR IGNORE INTO categories (name, type, color) VALUES (?, ?, ?)',
          category.name,
          category.type,
          category.color
        );
      }

      return db;
    }).catch((error) => {
      databasePromise = undefined;
      throw error;
    });
  }

  return databasePromise;
}
