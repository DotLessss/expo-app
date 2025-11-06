import 'dotenv/config';
import { type Config } from 'drizzle-kit';

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) throw new Error('Environment variable missing: DATABASE_URL');

export default {
  schema: './src/lib/drizzle/tables/index.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: DATABASE_URL,
  },
} satisfies Config;
