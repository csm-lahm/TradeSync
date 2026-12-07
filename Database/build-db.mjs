// Re-seeds the Items table in tradesync-test.db from seed.sql.
// EF Core owns the schema now, so this script does NOT create tables.
//
// Usage (from the repo root):
//   dotnet ef database update      <- once, or after any new migration
//   node Database/build-db.mjs     <- clears Items and inserts the seed rows
//
// Uses Node's built-in SQLite module (Node 22.5+), so nothing to install.

import { DatabaseSync } from 'node:sqlite';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dbPath = join(here, 'tradesync-test.db');

if (!existsSync(dbPath)) {
  console.error(`No database at ${dbPath}. Run "dotnet ef database update" first.`);
  process.exit(1);
}

const db = new DatabaseSync(dbPath);

const hasItems = db
  .prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'Items'")
  .get();
if (!hasItems) {
  console.error('No Items table. Run "dotnet ef database update" first.');
  process.exit(1);
}

// Wipe existing rows and reset the Id counter so the seed always starts at Id 1.
// (sqlite_sequence only exists because EF created Id with AUTOINCREMENT.)
db.exec('BEGIN');
try {
  db.exec("DELETE FROM Items; DELETE FROM sqlite_sequence WHERE name = 'Items';");
  db.exec(readFileSync(join(here, 'seed.sql'), 'utf8'));
  db.exec('COMMIT');
} catch (err) {
  db.exec('ROLLBACK');
  throw err;
}
console.log('Ran seed.sql');

const counts = db
  .prepare('SELECT Type, Unit, COUNT(*) AS n FROM Items GROUP BY Type, Unit ORDER BY Type, Unit')
  .all();
console.log('Items by type/unit:', counts.map(r => `${r.Type}/${r.Unit}=${r.n}`).join(', '));
db.close();
