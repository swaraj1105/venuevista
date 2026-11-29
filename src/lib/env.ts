import 'server-only';
import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().trim().min(1, { error: 'DATABASE_URL is required.' }),
  IP_HASH_SECRET: z
    .string()
    .trim()
    .min(32, { error: 'IP_HASH_SECRET must be at least 32 characters.' }),
});

export type ServerEnv = z.infer<typeof envSchema>;

let cachedEnv: ServerEnv | undefined;

export function getEnv(): ServerEnv {
  if (!cachedEnv) {
    cachedEnv = envSchema.parse({
      DATABASE_URL: process.env.DATABASE_URL,
      IP_HASH_SECRET: process.env.IP_HASH_SECRET,
    });
  }
  return cachedEnv;
}