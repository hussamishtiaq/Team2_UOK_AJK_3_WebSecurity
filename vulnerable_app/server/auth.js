import { db } from './db.js';

const text = (value) => (typeof value === 'string' ? value.slice(0, 200) : '');
export const publicUser = (u) => ({ id: u.id, username: u.username, role: u.role, displayName: u.display_name });

function startSession(req, res, next, user) {
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.user = publicUser(user);
    res.json({ message: 'Signed in successfully.', user: req.session.user });
  });
}

const reject = (res) => res.status(401).json({ error: 'Invalid username or password.' });

export function login(req, res, next) {
  const username = text(req.body?.username);
  const password = text(req.body?.password);
  // [V1 - SQL INJECTION] Deliberately unsafe: user input is concatenated into the SQL text.
  const sql = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  let user;
  try {
    user = db.prepare(sql).get(); // prepare() runs one statement only, so no stacked queries
  } catch {
    return res.status(400).json({ error: 'The login request could not be processed.' });
  }
  return user ? startSession(req, res, next, user) : reject(res);
}

export function quickLogin(req, res, next) {
  const username = text(req.body?.username);
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  // [V2 - AUTHENTICATION BYPASS] Deliberately broken: only the username is checked.
  // The password is never verified.
  return user ? startSession(req, res, next, user) : reject(res);
}

export function requireAuth(req, res, next) {
  if (!req.session.user) return res.status(401).json({ error: 'Please sign in.' });
  next();
}

// Non-enforcing lookup for pages that adjust what they show but do not require a session.
export const currentUser = (req) => req.session.user ?? null;
