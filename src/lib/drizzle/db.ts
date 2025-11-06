import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './tables';

const globalForDb = globalThis as unknown as {
  pool: Pool | undefined;
};

const pool =
  globalForDb.pool ??
  (globalForDb.pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  }));

export const db = drizzle({ client: pool, schema });
