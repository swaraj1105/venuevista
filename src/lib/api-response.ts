import { NextResponse } from 'next/server';

export type ApiErrorCode =
  | 'FORBIDDEN'
  | 'BAD_REQUEST'
  | 'UNSUPPORTED_MEDIA_TYPE'
  | 'PAYLOAD_TOO_LARGE'
  | 'VALIDATION_FAILED'
  | 'RATE_LIMITED'
  | 'SERVICE_UNAVAILABLE'
  | 'SERVER_ERROR';

export type ApiSuccess = { ok: true; referenceCode: string };
export type ApiFailure = {
  ok: false;
  error: {
    code: ApiErrorCode;
    message: string;
    fields?: Record<string, string>;
  };
};

const ERROR_CONFIG: Record<ApiErrorCode, { status: number; message: string }> = {
  FORBIDDEN: {
    status: 403,
    message: 'Cross-origin requests are not allowed.',
  },
  BAD_REQUEST: {
    status: 400,
    message: 'Invalid request payload.',
  },
  UNSUPPORTED_MEDIA_TYPE: {
    status: 415,
    message: 'Content-Type must be application/json.',
  },
  PAYLOAD_TOO_LARGE: {
    status: 413,
    message: 'Request payload exceeds the 8 KB limit.',
  },
  VALIDATION_FAILED: {
    status: 422,
    message: 'Please check the highlighted fields.',
  },
  RATE_LIMITED: {
    status: 429,
    message: 'Too many enquiries sent recently. Please try again in 10 minutes.',
  },
  SERVICE_UNAVAILABLE: {
    status: 503,
    message: 'Service is temporarily unavailable. Please try again shortly.',
  },
  SERVER_ERROR: {
    status: 500,
    message: 'Something went wrong on our end. Please try again.',
  },
};

interface ResponseMeta {
  reqId?: string;
  headers?: Record<string, string>;
}

function buildHeaders(meta?: ResponseMeta): Headers {
  const headers = new Headers(meta?.headers);
  headers.set('Cache-Control', 'no-store');
  if (meta?.reqId) {
    headers.set('X-Request-Id', meta.reqId);
  }
  return headers;
}

export function apiSuccess(
  referenceCode: string,
  status: 200 | 201 = 201,
  meta?: ResponseMeta,
): NextResponse<ApiSuccess> {
  return NextResponse.json(
    { ok: true, referenceCode },
    { status, headers: buildHeaders(meta) },
  );
}

export function apiError(
  code: ApiErrorCode,
  options?: ResponseMeta & { fields?: Record<string, string> },
): NextResponse<ApiFailure> {
  const { status, message } = ERROR_CONFIG[code];
  const errorBody: ApiFailure['error'] = options?.fields
    ? { code, message, fields: options.fields }
    : { code, message };

  return NextResponse.json(
    { ok: false, error: errorBody },
    { status, headers: buildHeaders(options) },
  );
}