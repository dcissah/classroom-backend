import { sql } from 'drizzle-orm';
import { index, pool } from './db/index.js';

try {
  const result = await index.execute<{ version: string }>(sql`SELECT version()`);
  const version = result.rows[0]?.version;

  if (!version) {
    throw new Error('Postgres version query returned no result');
  }

  console.log('Postgres version:', version);
} finally {
  await pool.end();
}