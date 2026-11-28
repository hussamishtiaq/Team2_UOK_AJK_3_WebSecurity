// Repeatable reset: removes every user row and inserts the three synthetic accounts.
import { db } from './db.js';
import { ACCOUNTS } from './accounts.js';
import { hashPassword } from './password.js';

db.exec('DELETE FROM users');
const insert = db.prepare('INSERT INTO users (id, username, password, role, display_name, email) VALUES (?, ?, ?, ?, ?, ?)');
// [V1 FIX] The password column stores only a salted hash.
for (const a of ACCOUNTS) insert.run(a.id, a.username, hashPassword(a.password), a.role, a.displayName, a.email);
console.log(`Seeded ${ACCOUNTS.length} synthetic users (fixed build, hashed passwords).`);
