import { z } from 'zod';
import { venues } from '@/data/venues';
import { ENQUIRY_EVENT_TYPES } from '@/types/venue';
import { addDaysISO, isValidISODate, todayIST } from '@/lib/ist';

export const MAX_BODY_BYTES = 8 * 1024;
export const MAX_DAYS_AHEAD = 730;

const INDIAN_MOBILE = /^(?:\+91|91|0)?[6-9]\d{9}$/;
const INTERNATIONAL = /^\+[1-9]\d{6,14}$/;

function stripPhone(raw: string): string {
  return raw.replace(/[\s\-().]/g, '');
}

export function isValidPhone(raw: string): boolean {
  const p = stripPhone(raw);
  return INDIAN_MOBILE.test(p) || INTERNATIONAL.test(p);
}

// Called by the server before storing. Indian numbers become +91XXXXXXXXXX.
export function normalizePhone(raw: string): string {
  const p = stripPhone(raw);

  if (p.startsWith('+')) return p;
  const digits = p.replace(/^0/, '').replace(/^91(?=[6-9]\d{9}$)/, '');
  return '+91' + digits;
}

export const enquirySchema = z
  .object({
    idempotencyKey: z.uuid(),
    venueId: z.string().trim().min(1).max(80),
    fullName: z
      .string()
      .trim()
      .min(2, { error: 'Enter your full name.' })
      .max(80, { error: 'Keep your name under 80 characters.' })
      .regex(/^[\p{L}\p{M}][\p{L}\p{M}\s'.-]*$/u, {
        error: 'Use letters, spaces, apostrophes or hyphens only.',
      }),
    email: z
      .email({ error: 'Enter a valid email address.' })
      .trim()
      .toLowerCase()
      .max(254),
    phone: z
      .string()
      .trim()
      .max(24)
      .refine(isValidPhone, {
        error: 'Enter an Indian mobile or an international number with +country code.',
      }),
    eventType: z.enum(ENQUIRY_EVENT_TYPES, { error: 'Choose an event type.' }),
    eventDate: z
      .string()
      .trim()
      .refine(isValidISODate, { error: 'Choose a valid date.' })
      .refine((d) => d >= todayIST(), { error: 'The event date cannot be in the past.' })
      .refine((d) => d <= addDaysISO(todayIST(), MAX_DAYS_AHEAD), {
        error: 'Choose a date within the next two years.',
      }),
    guestCount: z
      .number({ error: 'Enter the number of guests.' })
      .int({ error: 'Guests must be a whole number.' })
      .min(1, { error: 'At least 1 guest.' })
      .max(5000, { error: 'Maximum 5,000 guests.' }),
    message: z
      .string()
      .trim()
      .max(1000, { error: 'Keep your note under 1,000 characters.' })
      .optional(),
    website: z.string().max(200).optional(), // honeypot, tolerated here, handled in the route
  })
  .superRefine((data, ctx) => {
    const venue = venues.find((v) => v.id === data.venueId);
    if (!venue) {
      ctx.addIssue({ code: 'custom', path: ['venueId'], message: 'Choose a venue from the list.' });
      return;
    }

    if (data.guestCount > venue.capacity.max) {
      ctx.addIssue({
        code: 'custom',
        path: ['guestCount'],
        message: 'This venue seats up to ' + venue.capacity.max + ' guests.',
      });
    }
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryData = z.output<typeof enquirySchema>;