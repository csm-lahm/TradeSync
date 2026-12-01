// Rebuilds tradesync-test.db from schema.sql + seed.sql.
// Usage (from the repo root):  node Database/build-db.mjs
// Uses Node's built-in SQLite module (Node 22.5+), so nothing to install.

import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const db = new DatabaseSync(join(here, 'tradesync-test.db'));

for (const file of ['schema.sql', 'seed.sql']) {
  db.exec(readFileSync(join(here, file), 'utf8'));
  console.log(`Ran ${file}`);
}

const counts = db.prepare('SELECT Type, COUNT(*) AS n FROM Items GROUP BY Type').all();
console.log('Items by type:', counts.map(r => `${r.Type}=${r.n}`).join(', '));
db.close();
