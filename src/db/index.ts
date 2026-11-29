import { neon } from '@neondatabase/serverless';
import { drizzle, type NeonHttpDatabase } from 'drizzle-orm/neon-http';
import * as schema from './schema';
import { getEnv } from '@/lib/env';

let dbInstance: NeonHttpDatabase<typeof schema> | undefined;

export function getDb(): NeonHttpDatabase<typeof schema> {
  if (!dbInstance) {
    const sql = neon(getEnv().DATABASE_URL);
    dbInstance = drizzle(sql, { schema });
  }
  return dbInstance;
}