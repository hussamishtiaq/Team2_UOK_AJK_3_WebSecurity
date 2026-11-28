import { app } from './app.js';
import { db } from './db.js';
import { BUILD, HOST, PORT } from './config.js';

if (db.prepare('SELECT COUNT(*) AS n FROM users').get().n === 0) await import('./seed.js');

app.listen(PORT, HOST, (err) => {
  if (err) {
    console.error(`Cannot start: ${err.message}. Is another portal build already using port ${PORT}?`);
    process.exit(1);
  }
  console.log(`Employee Portal (${BUILD}) at http://${HOST}:${PORT}  -  local lab use only`);
});
