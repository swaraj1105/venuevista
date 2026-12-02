'use client';

import {
  useEffect,
  useReducer,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Loader2, Minus, Plus } from 'lucide-react';
import { toast } from 'sonner';
import {
  FieldShell,
  getFieldDescribedBy,
} from '@/components/sections/enquiry/field-shell';
import { SuccessPanel } from '@/components/sections/enquiry/success-panel';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { venues } from '@/data/venues';
import { useEnquiryIntent } from '@/hooks/use-enquiry-intent';
import type { ApiFailure, ApiSuccess } from '@/lib/api-response';
import { addDaysISO, todayIST } from '@/lib/ist';
import {
  MAX_DAYS_AHEAD,
  enquirySchema,
  type EnquiryInput,
} from '@/lib/validation/enquiry';
import { ENQUIRY_EVENT_TYPES, type EnquiryEventType } from '@/types/venue';

type ErrorKind = 'validation' | 'rate_limited' | 'network' | 'server';

type FormState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; referenceCode: string; intentVenueId: string | null }
  | { status: 'error'; kind: ErrorKind; message: string; retryAfter?: number };

type FormAction =
  | { type: 'SUBMIT' }
  | { type: 'SUCCESS'; referenceCode: string; intentVenueId: string | null }
  | { type: 'ERROR'; kind: ErrorKind; message: string; retryAfter?: number }
  | { type: 'RESET' };

function formReducer(_state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'SUBMIT':
      return { status: 'submitting' };
    case 'SUCCESS':
      return {
        status: 'success',
        referenceCode: action.referenceCode,
        intentVenueId: action.intentVenueId,
      };
    case 'ERROR':
      return {
        status: 'error',
        kind: action.kind,
        message: action.message,
        retryAfter: action.retryAfter,
      };
    case 'RESET':
      return { status: 'idle' };
  }
}

const EVENT_TYPE_LABELS: Record<EnquiryEventType, string> = {
  wedding: 'Wedding',
  reception: 'Reception',
  engagement: 'Engagement',
  corporate: 'Corporate event',
  birthday: 'Milestone birthday',
  'private-party': 'Private party',
  other: 'Other celebration',
};

const FIELD_KEYS = new Set<keyof EnquiryInput>([
  'venueId',
  'fullName',
  'email',
  'phone',
  'eventType',
  'eventDate',
  'guestCount',
  'message',
]);

const UNDERLINE_INPUT =
  'h-11 w-full rounded-none border-0 border-b border-line-strong bg-transparent! px-0 py-2 data-[size=default]:h-11 dark:bg-transparent! dark:hover:bg-transparent! text-base text-ink placeholder:text-ink-3/70 transition-colors focus-visible:border-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring aria-invalid:border-error read-only:opacity-60';

const emptySubscribe = () => () => {};

async function parseJsonSafe<T>(response: Response): Promise<T | null> {
  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export function EnquiryForm() {
  const { selectedVenueId, guests: intentGuests } = useEnquiryIntent();
  const [state, dispatch] = useReducer(formReducer, { status: 'idle' });
  const [retryCountdown, setRetryCountdown] = useState(0);

  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const submitLockRef = useRef(false);
  const idempotencyKeyRef = useRef('');
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const defaultVenueId = selectedVenueId ?? venues[0]?.id ?? '';
  const minEventDate = isHydrated ? todayIST() : undefined;
  const maxEventDate = minEventDate
    ? addDaysISO(minEventDate, MAX_DAYS_AHEAD)
    : undefined;

  const {
    register,
    control,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors, submitCount },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      idempotencyKey: '',
      venueId: defaultVenueId,
      fullName: '',
      email: '',
      phone: '',
      eventType: 'wedding',
      eventDate: '',
      guestCount: intentGuests ?? 150,
      message: '',
      website: '',
    },
  });

  useEffect(() => {
    const key = crypto.randomUUID();
    idempotencyKeyRef.current = key;
    setValue('idempotencyKey', key);
  }, [setValue]);

  useEffect(() => {
    if (!selectedVenueId) return;
    setValue('venueId', selectedVenueId, { shouldValidate: submitCount > 0 });
    if (typeof intentGuests === 'number' && intentGuests >= 1) {
      setValue('guestCount', intentGuests, { shouldValidate: submitCount > 0 });
    }
    const nextKey = crypto.randomUUID();
    idempotencyKeyRef.current = nextKey;
    setValue('idempotencyKey', nextKey);
  }, [selectedVenueId, intentGuests, setValue, submitCount]);

  useEffect(() => {
    if (retryCountdown <= 0) return;
    const timer = window.setInterval(() => {
      setRetryCountdown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [retryCountdown]);

  useEffect(() => {
    if (state.status === 'error') {
      errorSummaryRef.current?.focus();
    }
  }, [state.status]);

  const watchedVenueId = useWatch({ control, name: 'venueId' });
  const watchedGuestCount = useWatch({ control, name: 'guestCount' });
  const watchedEventDate = useWatch({ control, name: 'eventDate' });
  const watchedMessage = useWatch({ control, name: 'message' }) ?? '';

  const activeVenue = venues.find((v) => v.id === watchedVenueId) ?? venues[0];
  const isSubmitting = state.status === 'submitting';
  const isLocked = isSubmitting || retryCountdown > 0;

  function stepGuests(delta: number) {
    if (isSubmitting) return;
    const current = Number.isFinite(watchedGuestCount) ? watchedGuestCount : 100;
    const maxCap = activeVenue?.capacity.max ?? 5000;
    const next = Math.min(maxCap, Math.max(1, current + delta));
    setValue('guestCount', next, { shouldValidate: true, shouldDirty: true });
  }

  async function onValidSubmit(values: EnquiryInput) {
    if (submitLockRef.current || retryCountdown > 0) return;
    submitLockRef.current = true;
    dispatch({ type: 'SUBMIT' });

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10_000);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          idempotencyKey: idempotencyKeyRef.current || values.idempotencyKey,
        }),
        signal: controller.signal,
      });

      if (response.status === 201 || response.status === 200) {
        const data = await parseJsonSafe<ApiSuccess>(response);
        if (data?.ok && typeof data.referenceCode === 'string') {
          dispatch({
            type: 'SUCCESS',
            referenceCode: data.referenceCode,
            intentVenueId: selectedVenueId,
          });
          return;
        }
      }

      if (response.status === 422) {
        const data = await parseJsonSafe<ApiFailure>(response);
        if (data && !data.ok && data.error.fields) {
          for (const [key, msg] of Object.entries(data.error.fields)) {
            if (FIELD_KEYS.has(key as keyof EnquiryInput)) {
              setError(key as keyof EnquiryInput, { type: 'server', message: msg });
            }
          }
        }
        dispatch({
          type: 'ERROR',
          kind: 'validation',
          message: 'Please check the highlighted fields.',
        });
        return;
      }

      if (response.status === 429) {
        const headerSeconds = Number(response.headers.get('Retry-After'));
        const retryAfter =
          Number.isFinite(headerSeconds) && headerSeconds > 0
            ? Math.ceil(headerSeconds)
            : 600;
        setRetryCountdown(retryAfter);
        const message = `Too many enquiries from this connection. Please wait ${retryAfter} seconds before trying again.`;
        toast.error('Rate limit reached. Please wait before resending.');
        dispatch({ type: 'ERROR', kind: 'rate_limited', message, retryAfter });
        return;
      }

      const serverMessage =
        response.status === 503
          ? 'Service is temporarily unavailable. Please try again shortly.'
          : 'Something went wrong on our end. Please try again.';
      dispatch({ type: 'ERROR', kind: 'server', message: serverMessage });
    } catch {
      toast.error('Check your connection and try again.');
      dispatch({
        type: 'ERROR',
        kind: 'network',
        message: 'Check your connection and try again.',
      });
    } finally {
      window.clearTimeout(timeoutId);
      submitLockRef.current = false;
    }
  }

  function handleReset() {
    const freshKey = crypto.randomUUID();
    idempotencyKeyRef.current = freshKey;
    setRetryCountdown(0);
    reset({
      idempotencyKey: freshKey,
      venueId: activeVenue?.id ?? defaultVenueId,
      fullName: '',
      email: '',
      phone: '',
      eventType: 'wedding',
      eventDate: '',
      guestCount: intentGuests ?? 150,
      message: '',
      website: '',
    });
    dispatch({ type: 'RESET' });
  }

  if (state.status === 'success' && state.intentVenueId === selectedVenueId) {
    return (
      <SuccessPanel
        referenceCode={state.referenceCode}
        venueName={activeVenue?.name ?? 'Selected venue'}
        eventDate={watchedEventDate}
        guestCount={Number.isFinite(watchedGuestCount) ? watchedGuestCount : 1}
        onReset={handleReset}
      />
    );
  }

  const errorEntries = Object.entries(errors).filter(([key]) =>
    FIELD_KEYS.has(key as keyof EnquiryInput),
  );

  return (
    <form
      onSubmit={(event) => {
        void handleSubmit(onValidSubmit)(event);
      }}
      noValidate
      aria-busy={isSubmitting}
      className="space-y-7"
    >
      <input type="hidden" {...register('idempotencyKey')} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] size-px overflow-hidden"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          maxLength={200}
          {...register('website')}
        />
      </div>

      {state.status === 'error' || (submitCount > 0 && errorEntries.length > 0) ? (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className="border-l-2 border-error bg-paper px-4 py-3.5 text-sm text-ink outline-none"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              className="mt-0.5 size-4 shrink-0 text-error"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-medium text-error">
                {state.status === 'error'
                  ? state.message
                  : 'Please check the highlighted fields.'}
              </p>
              {state.status === 'error' &&
              state.kind === 'rate_limited' &&
              retryCountdown > 0 ? (
                <p className="text-xs text-ink-2">
                  Button unlocks automatically in {retryCountdown}s.
                </p>
              ) : null}
              {state.status === 'error' &&
              (state.kind === 'network' || state.kind === 'server') ? (
                <button
                  type="submit"
                  disabled={isLocked}
                  className="mt-1 inline-flex min-h-8 items-center border-b border-forest text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:border-brass-deep hover:text-brass-deep disabled:opacity-50"
                >
                  Try again
                </button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        <FieldShell
          id="venueId"
          label="Venue"
          required
          error={errors.venueId?.message}
        >
          <Controller
            name="venueId"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={field.onChange}
                onOpenChange={(open) => {
                  if (!open) field.onBlur();
                }}
                disabled={isSubmitting}
              >
                <SelectTrigger
                  id="venueId"
                  aria-invalid={Boolean(errors.venueId)}
                  aria-describedby={getFieldDescribedBy('venueId', {
                    hasError: Boolean(errors.venueId),
                  })}
                  className="h-11 w-full rounded-none border-0 border-b border-line-strong bg-transparent! px-0 py-2 data-[size=default]:h-11 dark:bg-transparent! dark:hover:bg-transparent! text-base text-ink shadow-none focus-visible:border-forest focus-visible:ring-2 focus-visible:ring-ring/40 aria-invalid:border-error"
                >
                  <SelectValue placeholder="Choose a venue" />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  className="max-h-72 border border-line bg-paper text-ink"
                >
                  {venues.map((venue) => (
                    <SelectItem key={venue.id} value={venue.id}>
                      {venue.name} ({venue.city})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </FieldShell>

        <FieldShell
          id="eventType"
          label="Event type"
          required
          error={errors.eventType?.message}
        >
          <Controller
            name="eventType"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={field.onChange}
                onOpenChange={(open) => {
                  if (!open) field.onBlur();
                }}
                disabled={isSubmitting}
              >
                <SelectTrigger
                  id="eventType"
                  aria-invalid={Boolean(errors.eventType)}
                  aria-describedby={getFieldDescribedBy('eventType', {
                    hasError: Boolean(errors.eventType),
                  })}
                  className="h-11 w-full rounded-none border-0 border-b border-line-strong bg-transparent! px-0 py-2 data-[size=default]:h-11 dark:bg-transparent! dark:hover:bg-transparent! text-base text-ink shadow-none focus-visible:border-forest focus-visible:ring-2 focus-visible:ring-ring/40 aria-invalid:border-error"
                >
                  <SelectValue placeholder="Choose event type" />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  className="border border-line bg-paper text-ink"
                >
                  {ENQUIRY_EVENT_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {EVENT_TYPE_LABELS[type]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </FieldShell>

        <FieldShell
          id="eventDate"
          label="Event date"
          required
          hint="IST calendar dates within the next 24 months."
          error={errors.eventDate?.message}
        >
          <input
            id="eventDate"
            type="date"
            min={minEventDate}
            max={maxEventDate}
            readOnly={isSubmitting}
            aria-invalid={Boolean(errors.eventDate)}
            aria-describedby={getFieldDescribedBy('eventDate', {
              hasHint: true,
              hasError: Boolean(errors.eventDate),
            })}
            className={UNDERLINE_INPUT}
            {...register('eventDate')}
          />
        </FieldShell>

        <FieldShell
          id="guestCount"
          label="Estimated guests"
          required
          hint={
            activeVenue
              ? `${activeVenue.name} hosts ${activeVenue.capacity.min}–${activeVenue.capacity.max.toLocaleString('en-IN')} guests.`
              : 'Enter expected guest count.'
          }
          error={errors.guestCount?.message}
        >
          <div className="flex items-center border-b border-line-strong focus-within:border-forest">
            <button
              type="button"
              onClick={() => stepGuests(-10)}
              disabled={isSubmitting || (watchedGuestCount ?? 0) <= 1}
              aria-label="Decrease guest count by 10"
              className="inline-flex size-10 shrink-0 items-center justify-center text-ink-2 transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-40"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <input
              id="guestCount"
              type="number"
              inputMode="numeric"
              min={1}
              max={5000}
              readOnly={isSubmitting}
              aria-invalid={Boolean(errors.guestCount)}
              aria-describedby={getFieldDescribedBy('guestCount', {
                hasHint: true,
                hasError: Boolean(errors.guestCount),
              })}
              className="h-11 w-full border-0 bg-transparent px-2 text-center text-base text-ink focus-visible:outline-none read-only:opacity-60"
              {...register('guestCount', { valueAsNumber: true })}
            />
            <button
              type="button"
              onClick={() => stepGuests(10)}
              disabled={isSubmitting}
              aria-label="Increase guest count by 10"
              className="inline-flex size-10 shrink-0 items-center justify-center text-ink-2 transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-40"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
        </FieldShell>

        <FieldShell
          id="fullName"
          label="Full name"
          required
          error={errors.fullName?.message}
        >
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            maxLength={80}
            placeholder="Asha Rao"
            readOnly={isSubmitting}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={getFieldDescribedBy('fullName', {
              hasError: Boolean(errors.fullName),
            })}
            className={UNDERLINE_INPUT}
            {...register('fullName')}
          />
        </FieldShell>

        <FieldShell
          id="email"
          label="Email address"
          required
          error={errors.email?.message}
        >
          <input
            id="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder="asha@example.com"
            readOnly={isSubmitting}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={getFieldDescribedBy('email', {
              hasError: Boolean(errors.email),
            })}
            className={UNDERLINE_INPUT}
            {...register('email')}
          />
        </FieldShell>
      </div>

      <FieldShell
        id="phone"
        label="Phone number"
        required
        hint="Indian 10-digit mobile (+91) or international number with +country code."
        error={errors.phone?.message}
      >
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          maxLength={24}
          placeholder="+91 98765 43210"
          readOnly={isSubmitting}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={getFieldDescribedBy('phone', {
            hasHint: true,
            hasError: Boolean(errors.phone),
          })}
          className={UNDERLINE_INPUT}
          {...register('phone')}
        />
      </FieldShell>

      <FieldShell
        id="message"
        label="Event brief & notes"
        headerRight={
          <span aria-live="polite" className="font-mono text-xs text-ink-3">
            {watchedMessage.length}/1000
          </span>
        }
        error={errors.message?.message}
      >
        <textarea
          id="message"
          rows={3}
          maxLength={1000}
          placeholder="Ceremony timing, dining preferences, room blocks, or setup notes…"
          readOnly={isSubmitting}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={getFieldDescribedBy('message', {
            hasError: Boolean(errors.message),
          })}
          className="w-full resize-y rounded-none border-0 border-b border-line-strong bg-transparent px-0 py-2 text-base text-ink placeholder:text-ink-3/70 transition-colors focus-visible:border-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring aria-invalid:border-error read-only:opacity-60"
          {...register('message')}
        />
      </FieldShell>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isLocked}
          aria-busy={isSubmitting}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 bg-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-forest-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>Sending…</span>
            </>
          ) : retryCountdown > 0 ? (
            <span>Wait {retryCountdown}s to retry</span>
          ) : (
            <span>Send enquiry</span>
          )}
        </button>
      </div>
    </form>
  );
}