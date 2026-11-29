import { sql } from 'drizzle-orm';
import { check, date, index, integer, pgEnum, pgTable, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core';

export const enquiryEventType = pgEnum('enquiry_event_type', [
  'wedding', 'reception', 'engagement', 'corporate', 'birthday', 'private-party', 'other',
]);

export const enquiries = pgTable(
  'enquiries',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    idempotencyKey: uuid('idempotency_key').notNull(),
    referenceCode: text('reference_code').notNull(), // e.g. VV-7K3M9Q
    venueId: text('venue_id').notNull(),
    venueName: text('venue_name').notNull(), // server-derived snapshot
    fullName: text('full_name').notNull(),
    email: text('email').notNull(),
    phone: text('phone').notNull(),
    eventType: enquiryEventType('event_type').notNull(),
    eventDate: date('event_date', { mode: 'string' }).notNull(), // YYYY-MM-DD
    guestCount: integer('guest_count').notNull(),
    message: text('message'),
    ipHash: text('ip_hash').notNull(), // HMAC, never the raw IP
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex('enquiries_idempotency_key_uq').on(t.idempotencyKey),
    uniqueIndex('enquiries_reference_code_uq').on(t.referenceCode),
    index('enquiries_ip_hash_created_at_idx').on(t.ipHash, t.createdAt),
    index('enquiries_venue_id_idx').on(t.venueId),
    check('enquiries_guest_count_range', sql`${t.guestCount} between 1 and 5000`),
    check('enquiries_name_len', sql`char_length(${t.fullName}) between 2 and 80`),
    check('enquiries_message_len', sql`${t.message} is null or char_length(${t.message}) <= 1000`),
  ],
);

export type NewEnquiry = typeof enquiries.$inferInsert;