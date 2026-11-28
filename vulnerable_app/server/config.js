import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const BUILD = 'vulnerable';
export const HOST = '127.0.0.1'; // loopback only, never change this
export const PORT = 5000;
export const DB_FILE = fileURLToPath(new URL('../users.db', import.meta.url));
export const DIST_DIR = fileURLToPath(new URL('../dist', import.meta.url));
export const PUBLIC_DIR = fileURLToPath(new URL('../public', import.meta.url));

// A new random secret on each start unless one is supplied.
export const SESSION_SECRET = process.env.SESSION_SECRET || randomBytes(32).toString('hex');

// Cross-origin allowlist: the portal itself and the local Vite dev server.
export const ALLOWED_ORIGINS = [PORT, 5173].flatMap((p) => [`http://127.0.0.1:${p}`, `http://localhost:${p}`]);

export const ADMIN_MARKER = 'ADMIN-ONLY-MARKER-VS26';
export const LOGIN_MARKER = 'PORTAL-LOGGED-IN-VS26';
