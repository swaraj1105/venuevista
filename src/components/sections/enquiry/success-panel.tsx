'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';
import { formatDateLong } from '@/lib/format';
import { dur, ease } from '@/lib/motion';

interface SuccessPanelProps {
  referenceCode: string;
  venueName: string;
  eventDate: string;
  guestCount: number;
  onReset: () => void;
}

const BRASS_DIAMONDS = [
  { id: 0, x: -68, y: -42, rotate: 135, scale: 1.0, delay: 0.02 },
  { id: 1, x: -54, y: -64, rotate: 225, scale: 0.85, delay: 0.04 },
  { id: 2, x: -28, y: -74, rotate: 135, scale: 1.1, delay: 0.01 },
  { id: 3, x: 0, y: -78, rotate: 225, scale: 0.9, delay: 0.05 },
  { id: 4, x: 28, y: -74, rotate: 135, scale: 1.05, delay: 0.02 },
  { id: 5, x: 54, y: -64, rotate: 225, scale: 0.85, delay: 0.06 },
  { id: 6, x: 68, y: -42, rotate: 135, scale: 1.0, delay: 0.03 },
  { id: 7, x: 76, y: -14, rotate: 225, scale: 0.9, delay: 0.04 },
  { id: 8, x: 72, y: 18, rotate: 135, scale: 1.0, delay: 0.01 },
  { id: 9, x: 56, y: 44, rotate: 225, scale: 0.8, delay: 0.05 },
  { id: 10, x: 30, y: 58, rotate: 135, scale: 0.95, delay: 0.03 },
  { id: 11, x: -30, y: 58, rotate: 225, scale: 0.95, delay: 0.02 },
  { id: 12, x: -56, y: 44, rotate: 135, scale: 0.8, delay: 0.06 },
  { id: 13, x: -72, y: 18, rotate: 225, scale: 1.0, delay: 0.03 },
  { id: 14, x: -76, y: -14, rotate: 135, scale: 0.9, delay: 0.01 },
  { id: 15, x: 0, y: 64, rotate: 225, scale: 0.85, delay: 0.04 },
] as const;

export function SuccessPanel({
  referenceCode,
  venueName,
  eventDate,
  guestCount,
  onReset,
}: SuccessPanelProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(referenceCode);
      setCopied(true);
      toast.success('Reference code copied.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy automatically. Please select the code manually.');
    }
  }

  return (
    <div className="py-4 sm:py-6">
      <div className="relative inline-flex items-center justify-center">
        {!prefersReducedMotion ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            {BRASS_DIAMONDS.map((diamond) => (
              <motion.span
                key={diamond.id}
                className="absolute size-2 bg-brass"
                initial={{ x: 0, y: 0, scale: 0.4, rotate: 45, opacity: 0 }}
                animate={{
                  x: diamond.x,
                  y: diamond.y,
                  scale: [0.4, diamond.scale, 0.6],
                  rotate: diamond.rotate,
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 0.62,
                  delay: diamond.delay,
                  ease: ease.out,
                }}
              />
            ))}
          </div>
        ) : null}

        <svg
          viewBox="0 0 88 104"
          className="h-24 w-20 text-forest"
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            d="M 10 96 L 10 44 A 34 34 0 0 1 78 44 L 78 96 Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: dur.enter, ease: ease.out }}
          />
          <motion.path
            d="M 30 56 L 40 66 L 59 45"
            stroke="var(--brass-deep)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: { delay: 0.52, duration: 0.32, ease: ease.out },
              opacity: { delay: 0.52, duration: 0.05 },
            }}
          />
        </svg>
      </div>

      <h3
        ref={headingRef}
        tabIndex={-1}
        className="mt-6 font-display text-3xl font-light tracking-[-0.015em] text-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-4xl"
      >
        Enquiry received
      </h3>

      <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-2">
        Your brief is logged with our venue desk. Keep the reference code below for any
        date or guest updates.
      </p>

      <div className="relative mt-7 overflow-hidden border-y border-dashed border-line-strong bg-paper px-6 py-4">
        <span
          aria-hidden="true"
          className="absolute -left-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full border border-line-strong bg-paper-2"
        />
        <span
          aria-hidden="true"
          className="absolute -right-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full border border-line-strong bg-paper-2"
        />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              Reference code
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tracking-[0.14em] text-forest">
              {referenceCode}
            </p>
          </div>

          <div className="border-l border-dashed border-line-strong pl-4">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-10 items-center gap-2 border border-line-strong bg-paper-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {copied ? (
                <>
                  <Check className="size-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-3">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
            Venue
          </dt>
          <dd className="mt-1 text-sm font-medium text-ink">{venueName}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
            Event date
          </dt>
          <dd className="mt-1 text-sm font-medium text-ink">
            {formatDateLong(eventDate)}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
            Guests
          </dt>
          <dd className="mt-1 text-sm font-medium text-ink">
            {guestCount.toLocaleString('en-IN')} guests
          </dd>
        </div>
      </dl>

      <div className="mt-8">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-11 items-center gap-2 border-b border-forest pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:border-brass-deep hover:text-brass-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          <span>Send another enquiry</span>
        </button>
      </div>
    </div>
  );
}