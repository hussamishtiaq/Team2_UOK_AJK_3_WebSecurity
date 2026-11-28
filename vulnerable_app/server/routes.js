import { Router } from 'express';
import { db } from './db.js';
import { login, quickLogin, requireAuth } from './auth.js';
import { renderSearch } from './search.js';
import { RECORDS } from './resources.js';
import { ADMIN_MARKER, BUILD, LOGIN_MARKER } from './config.js';

export const router = Router();

router.get('/api/health', (req, res) => res.json({ app: 'employee-portal', build: BUILD }));

router.post(['/api/auth/login', '/login'], login);
router.post(['/api/auth/quick-login', '/quick-login'], quickLogin);
router.get('/api/auth/me', requireAuth, (req, res) => res.json({ user: req.session.user }));

router.post(['/api/auth/logout', '/logout'], (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('portal.sid').json({ message: 'Signed out.' });
  });
});

router.get('/api/dashboard', requireAuth, (req, res) =>
  res.json({ marker: LOGIN_MARKER, user: req.session.user }));

router.get('/api/admin', requireAuth, (req, res) => {
  // [V3 - PRIVILEGE ESCALATION] Deliberately trusts a role supplied in the URL.
  const role = req.query.role || req.session.user.role;
  if (role !== 'admin') return res.status(403).json({ error: 'Administrator access is required.' });
  const users = db.prepare('SELECT id, username, role FROM users ORDER BY id').all();
  res.json({ marker: ADMIN_MARKER, users });
});

router.get('/api/profiles/:id', requireAuth, (req, res) => {
  if (!/^\d{1,9}$/.test(req.params.id)) return res.status(400).json({ error: 'Profile ID must be a number.' });
  // [V4 - IDOR] Deliberately missing: no check that the signed-in user owns this profile.
  const row = db.prepare('SELECT id, display_name, email FROM users WHERE id = ?').get(Number(req.params.id));
  if (!row) return res.status(404).json({ error: 'Profile not found.' });
  res.json({ profile: { id: row.id, displayName: row.display_name, email: row.email } });
});

// Made-up workplace resources for the dashboard (no user data).
router.get('/api/resources', requireAuth, (req, res) => res.json({ records: RECORDS }));

router.get(['/search', '/api/search'], renderSearch);
