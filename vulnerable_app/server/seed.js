// Repeatable reset: removes every user row and inserts the three synthetic accounts.
import { db } from './db.js';
import { ACCOUNTS } from './accounts.js';

db.exec('DELETE FROM users');
const insert = db.prepare('INSERT INTO users (id, username, password, role, display_name, email) VALUES (?, ?, ?, ?, ?, ?)');
// Plain-text passwords are used only in this isolated vulnerable build.
for (const a of ACCOUNTS) insert.run(a.id, a.username, a.password, a.role, a.displayName, a.email);
console.log(`Seeded ${ACCOUNTS.length} synthetic users (vulnerable build).`);
