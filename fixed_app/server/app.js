import express from 'express';
import session from 'express-session';
import cors from 'cors';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ALLOWED_ORIGINS, DIST_DIR, PUBLIC_DIR, SESSION_SECRET } from './config.js';
import { router } from './routes.js';


export const app = express();
app.disable('x-powered-by');

// CORS: only known local origins may call the API from a browser, with cookies.
app.use(cors({ origin: ALLOWED_ORIGINS, credentials: true, methods: ['GET', 'POST'] }));

// CSRF protection: reject state-changing requests that come from any other origin.
app.use((req, res, next) => {
  const { origin } = req.headers;
  if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && origin && !ALLOWED_ORIGINS.includes(origin)) {
    return res.status(403).json({ error: 'Request origin is not allowed.' });
  }
  next();
});

app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));
app.use(session({
  name: 'portal.sid',
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  // secure stays off because the lab runs over plain HTTP on loopback.
  cookie: { httpOnly: true, sameSite: 'strict', maxAge: 60 * 60 * 1000 },
}));

app.use(router);
app.use(express.static(PUBLIC_DIR));
app.use(express.static(DIST_DIR, { index: false }));

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));

// Every other page address is handled by the React app.
app.get('/{*page}', (req, res) => {
  const index = join(DIST_DIR, 'index.html');
  if (!existsSync(index)) return res.status(503).send('Run "npm run build" first.');
  res.sendFile(index);
});

// Controlled errors only: no stack traces are sent to the browser.
app.use((err, req, res, next) => {
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error('Server error:', err.message);
  res.status(status).json({ error: status === 500 ? 'Something went wrong.' : 'Bad request.' });
});
