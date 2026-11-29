import 'server-only';
import type { ApiErrorCode } from '@/lib/api-response';

export type LogEvent =
  | 'enquiry.created'
  | 'enquiry.idempotent'
  | 'enquiry.honeypot'
  | 'enquiry.rejected'
  | 'enquiry.error';

export interface RequestLogEntry {
  evt: LogEvent;
  status: number;
  code: ApiErrorCode | 'OK';
  ms: number;
  reqId: string;
  errClass?: string;
}

export function getErrorClassName(err: unknown): string {
  if (err instanceof Error && err.constructor?.name) {
    return err.constructor.name;
  }
  if (
    typeof err === 'object' &&
    err !== null &&
    'constructor' in err &&
    typeof err.constructor === 'function' &&
    err.constructor.name
  ) {
    return err.constructor.name;
  }
  return 'UnknownError';
}

export function logRequest(entry: RequestLogEntry): void {
  const record: Record<string, string | number> = {
    evt: entry.evt,
    status: entry.status,
    code: entry.code,
    ms: Math.max(0, Math.round(entry.ms)),
    reqId: entry.reqId,
  };

  if (entry.errClass) {
    record.errClass = entry.errClass;
  }

  process.stdout.write(`${JSON.stringify(record)}\n`);
}