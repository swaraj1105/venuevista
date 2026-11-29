import { randomInt, randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { venues } from '@/data/venues';
import { getDb } from '@/db';
import { enquiries, type NewEnquiry } from '@/db/schema';
import { apiError, apiSuccess, type ApiErrorCode } from '@/lib/api-response';
import { getErrorClassName, logRequest, type LogEvent } from '@/lib/logger';
import { countRecent, hashIp } from '@/lib/rate-limit';
import { enquirySchema, MAX_BODY_BYTES, normalizePhone } from '@/lib/validation/enquiry';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const REF_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const RATE_LIMIT_WINDOW_MINUTES = 10;
const RATE_LIMIT_MAX_REQUESTS = 3;
const RETRY_AFTER_SECONDS = '600';

function generateReferenceCode(): string {
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += REF_ALPHABET[randomInt(0, REF_ALPHABET.length)];
  }
  return `VV-${suffix}`;
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  const host = request.headers.get('host');
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const realIp = request.headers.get('x-real-ip')?.trim();
  return forwarded || realIp || 'unknown';
}

function isConnectionOrTimeoutError(err: unknown): boolean {
  const errClass = getErrorClassName(err);
  if (errClass === 'TimeoutError' || errClass === 'AbortError' || errClass === 'NeonDbError') {
    return true;
  }
  if (typeof err === 'object' && err !== null && 'code' in err) {
    const code = String((err as { code?: unknown }).code ?? '');
    return ['ECONNREFUSED', 'ECONNRESET', 'ETIMEDOUT', 'ENOTFOUND', '57P01', '57P03', '08001', '08006'].includes(code);
  }
  return err instanceof TypeError;
}

export async function POST(request: Request): Promise<NextResponse> {
  const start = performance.now();
  const reqId = randomUUID();

  const reject = (
    code: ApiErrorCode,
    status: number,
    options?: { fields?: Record<string, string>; headers?: Record<string, string>; evt?: LogEvent; errClass?: string },
  ): NextResponse => {
    logRequest({
      evt: options?.evt ?? 'enquiry.rejected',
      status,
      code,
      ms: performance.now() - start,
      reqId,
      errClass: options?.errClass,
    });
    return apiError(code, { reqId, fields: options?.fields, headers: options?.headers });
  };

  if (!isSameOrigin(request)) {
    return reject('FORBIDDEN', 403);
  }

  const mediaType = (request.headers.get('content-type') ?? '').split(';')[0]?.trim().toLowerCase();
  if (mediaType !== 'application/json') {
    return reject('UNSUPPORTED_MEDIA_TYPE', 415);
  }

  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return reject('PAYLOAD_TOO_LARGE', 413);
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return reject('BAD_REQUEST', 400);
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
    return reject('PAYLOAD_TOO_LARGE', 413);
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawText);
  } catch {
    return reject('BAD_REQUEST', 400);
  }

  const validation = enquirySchema.safeParse(parsedBody);
  if (!validation.success) {
    const fields: Record<string, string> = {};
    for (const issue of validation.error.issues) {
      const key = issue.path.length > 0 ? String(issue.path[0]) : '_form';
      if (!fields[key]) {
        fields[key] = issue.message;
      }
    }
    return reject('VALIDATION_FAILED', 422, { fields });
  }

  const data = validation.data;

  if (data.website !== undefined && data.website.length > 0) {
    const fakeCode = generateReferenceCode();
    logRequest({ evt: 'enquiry.honeypot', status: 201, code: 'OK', ms: performance.now() - start, reqId });
    return apiSuccess(fakeCode, 201, { reqId });
  }

  const venue = venues.find((v) => v.id === data.venueId);
  if (!venue) {
    return reject('VALIDATION_FAILED', 422, { fields: { venueId: 'Choose a venue from the list.' } });
  }

  try {
    const db = getDb();
    const ipHash = hashIp(getClientIp(request));

    const [existing] = await db
      .select({ referenceCode: enquiries.referenceCode })
      .from(enquiries)
      .where(eq(enquiries.idempotencyKey, data.idempotencyKey))
      .limit(1);

    if (existing) {
      logRequest({ evt: 'enquiry.idempotent', status: 200, code: 'OK', ms: performance.now() - start, reqId });
      return apiSuccess(existing.referenceCode, 200, { reqId });
    }

    const recentCount = await countRecent(ipHash, RATE_LIMIT_WINDOW_MINUTES);
    if (recentCount >= RATE_LIMIT_MAX_REQUESTS) {
      return reject('RATE_LIMITED', 429, { headers: { 'Retry-After': RETRY_AFTER_SECONDS } });
    }

    const newEnquiry: NewEnquiry = {
      idempotencyKey: data.idempotencyKey,
      referenceCode: generateReferenceCode(),
      venueId: venue.id,
      venueName: venue.name,
      fullName: data.fullName,
      email: data.email,
      phone: normalizePhone(data.phone),
      eventType: data.eventType,
      eventDate: data.eventDate,
      guestCount: data.guestCount,
      message: data.message && data.message.length > 0 ? data.message : null,
      ipHash,
    };

    const [inserted] = await db
      .insert(enquiries)
      .values(newEnquiry)
      .onConflictDoNothing({ target: enquiries.idempotencyKey })
      .returning({ referenceCode: enquiries.referenceCode });

    if (inserted) {
      logRequest({ evt: 'enquiry.created', status: 201, code: 'OK', ms: performance.now() - start, reqId });
      return apiSuccess(inserted.referenceCode, 201, { reqId });
    }

    const [raced] = await db
      .select({ referenceCode: enquiries.referenceCode })
      .from(enquiries)
      .where(eq(enquiries.idempotencyKey, data.idempotencyKey))
      .limit(1);

    if (raced) {
      logRequest({ evt: 'enquiry.idempotent', status: 200, code: 'OK', ms: performance.now() - start, reqId });
      return apiSuccess(raced.referenceCode, 200, { reqId });
    }

    return reject('SERVER_ERROR', 500, { evt: 'enquiry.error' });
  } catch (err) {
    const errClass = getErrorClassName(err);
    if (isConnectionOrTimeoutError(err)) {
      return reject('SERVICE_UNAVAILABLE', 503, { evt: 'enquiry.error', errClass });
    }
    return reject('SERVER_ERROR', 500, { evt: 'enquiry.error', errClass });
  }
}