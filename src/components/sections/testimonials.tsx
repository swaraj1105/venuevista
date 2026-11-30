import { InfiniteMovingCards, type MovingCardItem } from '@/components/shared/infinite-moving-cards';
import { SectionHeading } from '@/components/shared/section-heading';

// Fictional sample testimonials (labelled as such in the section header).
const TESTIMONIALS: readonly MovingCardItem[] = [
  {
    initials: 'MK',
    name: 'Meera & Kabir Sethi',
    title: 'Wedding reception · Udaipur',
    detail: 'Nilaya Lakehouse, 240 guests',
    quote:
      'Seeing the per-plate tariff and terrace capacity side by side saved us three weeks of back-and-forth before we ever boarded a flight to Udaipur.',
  },
  {
    initials: 'RD',
    name: 'Rohan Deshmukh',
    title: 'Annual leadership summit · Bengaluru',
    detail: 'The Glasshouse, 140 guests',
    quote:
      'Most venue listings bury acoustic specs and rental minimums. VenueVista laid out the breakout rooms and total catering estimate on a single sheet.',
  },
  {
    initials: 'AN',
    name: 'Ananya Nair',
    title: 'Engagement dinner · Goa',
    detail: 'Calangute Cove Retreat, 110 guests',
    quote:
      'Comparing our top three coastal venues in one table made the rain-backup and guest-villa trade-offs obvious to both families in ten minutes.',
  },
  {
    initials: 'VR',
    name: 'Vikramaditya Rao',
    title: 'Milestone fiftieth · Hyderabad',
    detail: 'Golconda Terrace Club, 190 guests',
    quote:
      'The budget estimator kept our Signature menu and terrace bar numbers grounded from day one, and one enquiry brought back a clear hold.',
  },
];

export function Testimonials() {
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

        <div className="mt-12 border-t border-line pt-10">
          <InfiniteMovingCards
            items={TESTIMONIALS}
            direction="left"
            speed="slow"
            label="Sample testimonials"
          />
        </div>
      </div>
    </section>
  );
}
