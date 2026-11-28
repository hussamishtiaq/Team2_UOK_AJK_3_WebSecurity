import { DatabaseSync } from 'node:sqlite';
import { DB_FILE } from './config.js';

export const db = new DatabaseSync(DB_FILE);

db.exec(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('employee', 'admin')),
  display_name TEXT NOT NULL,
  email TEXT NOT NULL
)`);
