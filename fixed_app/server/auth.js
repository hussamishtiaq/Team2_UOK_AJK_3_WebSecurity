import { db } from './db.js';
import { hashPassword, verifyPassword } from './password.js';

const text = (value) => (typeof value === 'string' ? value.slice(0, 200) : '');
export const publicUser = (u) => ({ id: u.id, username: u.username, role: u.role, displayName: u.display_name });

// Checked when the username is unknown, so both failures take about the same time.
const DUMMY_HASH = hashPassword('no-such-account');

// The single place where credentials are verified.
function authenticate(username, password) {
  // [V1 FIX] Parameterized query: input is always data, never SQL.
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  const matches = verifyPassword(password, user?.password ?? DUMMY_HASH);
  return user && password && matches ? user : null;
}

function signIn(req, res, next) {
  const user = authenticate(text(req.body?.username), text(req.body?.password));
  if (!user) return res.status(401).json({ error: 'Invalid username or password.' });
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.userId = user.id; // only the ID is kept; the role is read from the database
    res.json({ message: 'Signed in successfully.', user: publicUser(user) });
  });
}

export const login = signIn;
// [V2 FIX] Quick login now requires the same credential verification as normal login.
export const quickLogin = signIn;

export function requireAuth(req, res, next) {
  const user = req.session.userId && db.prepare('SELECT * FROM users WHERE id = ?').get(req.session.userId);
  if (!user) return res.status(401).json({ error: 'Please sign in.' });
  req.user = publicUser(user); // trusted identity for this request
  next();
}

export function requireAdmin(req, res, next) {
  // [V3 FIX] The role comes from the database record of the signed-in user only.
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Administrator access is required.' });
  next();
}

export function requireOwnerOrAdmin(req, res, next) {
  // [V4 FIX] Object-level check on every profile request.
  if (req.user.role !== 'admin' && req.user.id !== Number(req.params.id)) {
    return res.status(403).json({ error: 'You can only view your own profile.' });
  }
  next();
}

// Non-enforcing lookup for pages that adjust what they show but do not require a session.
export function currentUser(req) {
  const user = req.session.userId && db.prepare('SELECT * FROM users WHERE id = ?').get(req.session.userId);
  return user ? publicUser(user) : null;
}
