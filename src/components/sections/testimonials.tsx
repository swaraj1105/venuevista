'use client';

import { useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SectionHeading } from '@/components/shared/section-heading';
import { dur, ease } from '@/lib/motion';

interface TestimonialItem {
  id: string;
  initials: string;
  author: string;
  role: string;
  venueNote: string;
  quote: string;
}

const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    id: 'meera-kabir',
    initials: 'MK',
    author: 'Meera & Kabir Sethi',
    role: 'Wedding reception · Udaipur',
    venueNote: 'Nilaya Lakehouse, 240 guests',
    quote:
      'Seeing the per-plate tariff and terrace capacity side by side saved us three weeks of back-and-forth before we ever boarded a flight to Udaipur.',
  },
  {
    id: 'rohan-deshmukh',
    initials: 'RD',
    author: 'Rohan Deshmukh',
    role: 'Annual leadership summit · Bengaluru',
    venueNote: 'The Glasshouse, 140 guests',
    quote:
      'Most venue listings bury acoustic specs and rental minimums. VenueVista laid out the breakout rooms and total catering estimate on a single sheet.',
  },
  {
    id: 'ananya-nair',
    initials: 'AN',
    author: 'Ananya Nair',
    role: 'Engagement dinner · Goa',
    venueNote: 'Calangute Cove Retreat, 110 guests',
    quote:
      'Comparing our top three coastal venues in one table made the rain-backup and guest-villa trade-offs obvious to both families in ten minutes.',
  },
  {
    id: 'vikramaditya-rao',
    initials: 'VR',
    author: 'Vikramaditya Rao',
    role: 'Milestone fiftieth · Hyderabad',
    venueNote: 'Golconda Terrace Club, 190 guests',
    quote:
      'The budget estimator kept our Signature menu and terrace bar numbers grounded from day one, and one enquiry brought back a clear hold.',
  },
] as const;

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = TESTIMONIALS[activeIndex] ?? TESTIMONIALS[0];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveIndex((index + 1) % TESTIMONIALS.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveIndex((index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    }
  }

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-t border-line bg-paper-2/50"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-[var(--section-y)] md:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            number="08"
            eyebrow="Host notes"
            title="Words from past gatherings."
            headingId="testimonials-heading"
          />

          <p className="border border-line-strong px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink-3">
            Sample testimonials
          </p>
        </div>

        <div className="mt-12 border-t border-line pt-10 lg:grid lg:grid-cols-12 lg:gap-12">
          <div
            role="tabpanel"
            id={`testimonial-panel-${active.id}`}
            aria-labelledby={`testimonial-tab-${active.id}`}
            className="lg:col-span-9"
          >
            <AnimatePresence mode="wait">
              <motion.figure
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: dur.base, ease: ease.inOut }}
              >
                <blockquote className="font-display text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.15] tracking-[-0.01em] text-ink">
                  “{active.quote}”
                </blockquote>

                <figcaption className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <span className="font-medium text-ink">{active.author}</span>
                  <span aria-hidden="true" className="text-brass-deep">
                    ·
                  </span>
                  <span className="text-ink-2">{active.role}</span>
                  <span aria-hidden="true" className="text-brass-deep">
                    ·
                  </span>
                  <span className="text-ink-3">{active.venueNote}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div
            role="tablist"
            aria-label="Sample testimonials"
            className="mt-10 flex flex-wrap items-end gap-4 border-t border-line pt-6 lg:col-span-12"
          >
            {TESTIMONIALS.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`testimonial-tab-${item.id}`}
                  aria-selected={isActive}
                  aria-controls={`testimonial-panel-${item.id}`}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className="group flex min-h-11 cursor-pointer items-center gap-3 pr-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-12 w-10 items-center justify-center rounded-t-full border font-display text-sm transition-colors ${
                      isActive
                        ? 'border-forest bg-forest text-paper'
                        : 'border-line-strong bg-paper text-ink-2 group-hover:border-forest group-hover:text-forest'
                    }`}
                  >
                    {item.initials}
                  </span>

                  <span className="block">
                    <span
                      className={`block text-sm font-medium transition-colors ${
                        isActive ? 'text-forest' : 'text-ink-2 group-hover:text-ink'
                      }`}
                    >
                      {item.author}
                    </span>
                    <span className="block text-xs text-ink-3">{item.role}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}