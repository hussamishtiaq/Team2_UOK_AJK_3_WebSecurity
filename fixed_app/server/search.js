// Server-rendered search page (not React), so the HTTP response itself shows how input is output.
import { currentUser } from './auth.js';
import { RECORDS } from './resources.js';

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapeHtml = (value) => value.replace(/[&<>"']/g, (c) => ENTITIES[c]);

// The records are fixed text from our own code, so they are safe to place in the page.
const recordItems = RECORDS.map(([title, category, summary]) =>
  `<li data-search="${`${title} ${category}`.toLowerCase()}"><span class="letter" aria-hidden="true">${title[0]}</span><span class="text"><b>${title}</b><span>${summary}</span></span><span class="tag">${category}</span></li>`).join('');

const ICONS = {
  overview: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  profile: '<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/>',
  admin: '<path d="M12 3 5 6v5c0 5 3 8.5 7 10 4-1.5 7-5 7-10V6z"/>',
};
const link = (key, href, label, current) =>
  `<a class="item" href="${href}" aria-label="${label}"${current ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[key]}</svg><span>${label}</span></a>`;

// Matches the signed-in navigation shown by the React app; falls back to a sign-in link when no session exists.
function renderNav(req) {
  const user = currentUser(req);
  if (!user) return link('profile', '/login', 'Sign in', false);
  return [
    link('overview', '/dashboard', 'Overview', false),
    link('search', '/search', 'Search', true),
    link('profile', `/profile/${user.id}`, 'My profile', false),
    user.role === 'admin' ? link('admin', '/admin', 'Administration', false) : '',
  ].join('');
}

export function renderSearch(req, res) {
  const q = typeof req.query.q === 'string' ? req.query.q.slice(0, 300) : '';
  // [V5 FIX] The query is HTML-escaped, so the browser shows it as text.
  const shown = escapeHtml(q);
  res.type('html').send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Search | Northstar Employee Portal</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/search.css">
  <script src="/search-filter.js" defer></script>
</head>
<body>
  <aside class="sidebar">
    <div class="brand"><img src="/favicon.svg" alt=""><span>NORTHSTAR<i>.</i></span></div>
    <div class="label">WORKSPACE</div>
    ${renderNav(req)}
  </aside>
  <div class="page">
    <header class="topbar"><span>Workspace / <strong>Search</strong></span></header>
    <main>
      <p class="eyebrow">Directory search</p>
      <h1>Find what you need.</h1>
      <p class="muted">Search company policies, services and guides.</p>
      <form method="get" action="/search" role="search">
        <label for="q">Search term</label>
        <div class="bar"><input id="q" name="q" maxlength="300" autocomplete="off" placeholder="Start typing, for example: leave"><button>Search</button></div>
      </form>
      ${q ? `<section id="submitted" class="card echo"><p class="muted">You searched for:</p><div id="query-echo">${shown}</div></section>` : ''}
      <section class="card" aria-labelledby="records-title">
        <div class="list-head"><div><p class="eyebrow">Results</p><h2 id="records-title">Workplace directory</h2></div><p id="count" class="muted" role="status">${RECORDS.length} records, A to Z</p></div>
        <ul id="records">${recordItems}</ul>
        <p id="empty" class="muted" hidden>No matching records. Try a different word.</p>
      </section>
    </main>
  </div>
</body>
</html>`);
}
