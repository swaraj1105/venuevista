import { randomUUID } from 'node:crypto';

function resolveBaseUrl(argv, env) {
  let raw = '';

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith('--base-url=')) {
      raw = arg.slice('--base-url='.length);
      break;
    }
    if (arg === '--base-url' && argv[i + 1]) {
      raw = argv[i + 1];
      break;
    }
    if (!arg.startsWith('-')) {
      raw = arg;
      break;
    }
  }

  if (!raw && env.BASE_URL) {
    raw = env.BASE_URL;
  }

  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return trimmed;
  } catch {
    return null;
  }
}

function getISTDateOffset(daysOffset) {
  const target = new Date(Date.now() + daysOffset * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(target);
}

function extractReferenceCode(payload) {
  if (!payload || typeof payload !== 'object') {
    return null;
  }
  if (typeof payload.referenceCode === 'string') {
    return payload.referenceCode;
  }
  if (
    payload.data &&
    typeof payload.data === 'object' &&
    typeof payload.data.referenceCode === 'string'
  ) {
    return payload.data.referenceCode;
  }
  return null;
}

function isValidReferenceCode(code) {
  return typeof code === 'string' && /^VV-[A-Z0-9]{6}$/.test(code);
}

function buildValidPayload(overrides = {}) {
  return {
    idempotencyKey: randomUUID(),
    venueId: 'nilaya-lakehouse-udaipur',
    fullName: 'Test Person',
    email: 'test@example.com',
    phone: '9876543210',
    eventType: 'wedding',
    eventDate: getISTDateOffset(30),
    guestCount: 100,
    message: 'Automated smoke test enquiry.',
    ...overrides,
  };
}

async function main() {
  const args = process.argv.slice(2);
  const withRateLimit = args.includes('--with-rate-limit');
  const baseUrl = resolveBaseUrl(args, process.env);

  if (!baseUrl) {
    console.error('Usage: BASE_URL=https://your-app.vercel.app node scripts/smoke.mjs [--with-rate-limit]');
    process.exit(1);
  }

  const endpoint = `${baseUrl}/api/enquiries`;
  let failed = 0;

  function record(name, passed, detail = '') {
    const suffix = detail ? ` (${detail})` : '';
    if (passed) {
      console.log(`PASS: ${name}${suffix}`);
    } else {
      failed += 1;
      console.error(`FAIL: ${name}${suffix}`);
    }
  }

  async function safeFetch(url, options) {
    try {
      return await fetch(url, options);
    } catch {
      return null;
    }
  }

  // 1. GET -> 405
  {
    const res = await safeFetch(endpoint, { method: 'GET' });
    record('GET /api/enquiries returns 405', res?.status === 405, `status=${res?.status ?? 'network_error'}`);
  }

  // 2. Wrong Content-Type -> 415
  {
    const res = await safeFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: 'a=1',
    });
    record('Wrong Content-Type returns 415', res?.status === 415, `status=${res?.status ?? 'network_error'}`);
  }

  // 3. Oversized body (> 8 KB) -> 413
  {
    const oversized = JSON.stringify(buildValidPayload({ message: 'a'.repeat(9000) }));
    const res = await safeFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: oversized,
    });
    record('Oversized body returns 413', res?.status === 413, `status=${res?.status ?? 'network_error'}`);
  }

  // 4. Invalid JSON -> 400
  {
    const res = await safeFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{invalid-json',
    });
    record('Invalid JSON returns 400', res?.status === 400, `status=${res?.status ?? 'network_error'}`);
  }

  // 5. Empty object -> 422
  {
    const res = await safeFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    });
    record('Empty object returns 422', res?.status === 422, `status=${res?.status ?? 'network_error'}`);
  }

  // 6. Past date (IST) -> 422
  {
    const res = await safeFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildValidPayload({ eventDate: getISTDateOffset(-2) })),
    });
    record('Past IST date returns 422', res?.status === 422, `status=${res?.status ?? 'network_error'}`);
  }

  // 7. Unknown venue -> 422
  {
    const res = await safeFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildValidPayload({ venueId: 'unknown-venue-id' })),
    });
    record('Unknown venue returns 422', res?.status === 422, `status=${res?.status ?? 'network_error'}`);
  }

  // 8. Guests above venue capacity (max 600) -> 422
  {
    const res = await safeFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildValidPayload({ guestCount: 601 })),
    });
    record('Guests above capacity returns 422', res?.status === 422, `status=${res?.status ?? 'network_error'}`);
  }

  // 9. Honeypot filled -> 201 with no database persistence
  {
    const honeypotPayload = JSON.stringify(buildValidPayload({ website: 'https://bot.example' }));
    const first = await safeFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: honeypotPayload,
    });
    const second = await safeFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: honeypotPayload,
    });

    let code1 = null;
    let code2 = null;
    try {
      if (first) code1 = extractReferenceCode(await first.json());
      if (second) code2 = extractReferenceCode(await second.json());
    } catch {
      // leave null on parse failure
    }

    const ok =
      first?.status === 201 &&
      second?.status === 201 &&
      isValidReferenceCode(code1) &&
      isValidReferenceCode(code2) &&
      code1 !== code2;
    record(
      'Honeypot returns 201 without persisting',
      ok,
      `statuses=${first?.status ?? 'network_error'}/${second?.status ?? 'network_error'}`,
    );
  }

  // 10 & 11. Valid POST -> 201 with reference code, then same idempotencyKey -> 200 with same code
  {
    const sharedPayload = JSON.stringify(buildValidPayload());
    const first = await safeFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: sharedPayload,
    });

    let firstCode = null;
    try {
      if (first) firstCode = extractReferenceCode(await first.json());
    } catch {
      // leave null
    }

    const validOk = first?.status === 201 && isValidReferenceCode(firstCode);
    record(
      'Valid POST returns 201 with reference code',
      validOk,
      `status=${first?.status ?? 'network_error'}`,
    );

    const second = await safeFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: sharedPayload,
    });

    let secondCode = null;
    try {
      if (second) secondCode = extractReferenceCode(await second.json());
    } catch {
      // leave null
    }

    const idempotentOk =
      second?.status === 200 &&
      isValidReferenceCode(firstCode) &&
      secondCode === firstCode;
    record(
      'Duplicate idempotency key returns 200 with same code',
      idempotentOk,
      `status=${second?.status ?? 'network_error'}`,
    );
  }

  // 12. Optional --with-rate-limit flag
  if (withRateLimit) {
    console.log('WARN: --with-rate-limit enabled; sending extra valid POSTs that store test rows in the database.');
    let hit429 = false;
    let lastStatus = 'network_error';

    for (let attempt = 1; attempt <= 12; attempt += 1) {
      const res = await safeFetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildValidPayload()),
      });
      lastStatus = res?.status ?? 'network_error';
      if (res?.status === 429) {
        hit429 = true;
        break;
      }
    }

    record('Rate limit enforces 429 after burst of valid POSTs', hit429, `last_status=${lastStatus}`);
  }

  if (failed > 0) {
    process.exit(1);
  }
}

main();