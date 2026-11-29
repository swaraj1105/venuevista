import 'server-only';
import { createHmac } from 'node:crypto';
import { and, count, eq, gte } from 'drizzle-orm';
import { getDb } from '@/db';
import { enquiries } from '@/db/schema';
import { getEnv } from '@/lib/env';

export function hashIp(ip: string): string {
  return createHmac('sha256', getEnv().IP_HASH_SECRET).update(ip).digest('hex');
}

export async function countRecent(ipHash: string, minutes: number): Promise<number> {
  const since = new Date(Date.now() - minutes * 60_000);
  const db = getDb();

  const [row] = await db
    .select({ value: count() })
    .from(enquiries)
    .where(and(eq(enquiries.ipHash, ipHash), gte(enquiries.createdAt, since)));

  return Number(row?.value ?? 0);
}