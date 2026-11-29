'use client';

import { useMemo } from 'react';
import { useLenis } from 'lenis/react';
import { Check, Minus, X } from 'lucide-react';
import { motion } from 'motion/react';
import { ArchImage } from '@/components/shared/arch-image';
import { SectionHeading } from '@/components/shared/section-heading';
import { Button } from '@/components/ui/button';
import { venues } from '@/data/venues';
import { useCompare } from '@/hooks/use-compare';
import { useEnquiryIntent } from '@/hooks/use-enquiry-intent';
import { formatINR } from '@/lib/format';
import { spring } from '@/lib/motion';
import { AMENITIES, type Amenity, type Venue } from '@/types/venue';

const ALL_VENUES: readonly Venue[] = venues;

const AMENITY_LABELS: Record<Amenity, string> = {
  parking: 'Parking',
  valet: 'Valet',
  ac: 'Air conditioning',
  catering: 'Catering',
  decor: 'Decor',
  av: 'AV & sound',
  bar: 'Bar',
  rooms: 'Guest rooms',
  'power-backup': 'Power backup',
  accessible: 'Accessible',
};

export function CompareTable() {
  const { ids, remove } = useCompare();
  const { selectVenueForEnquiry } = useEnquiryIntent();
  const lenis = useLenis();

  const selectedVenues = useMemo(
    () =>
      ids
        .map((id) => ALL_VENUES.find((venue) => venue.id === id))
        .filter((venue): venue is Venue => venue !== undefined),
    [ids],
  );

  const lowestPricePerPlate = useMemo(() => {
    if (selectedVenues.length < 2) {
      return null;
    }
    return Math.min(...selectedVenues.map((venue) => venue.pricePerPlate));
  }, [selectedVenues]);

  function handleBrowseExplorer() {
    const target = document.getElementById('explorer');
    if (!target) {
      return;
    }
    if (lenis) {
      lenis.scrollTo(target, { offset: -96 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <section
      id="compare"
      aria-labelledby="compare-heading"
      className="scroll-mt-24 border-t border-line py-[var(--section-y)]"
    >
      <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="04"
          eyebrow="Side-by-side"
          title="Compare venues"
          description="Weigh capacities, per-plate rates, and included amenities across up to three shortlisted spaces."
          headingId="compare-heading"
        />

        {selectedVenues.length < 2 ? (
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-y border-line py-8 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-base text-ink-2">
                Choose two or three venues in the explorer.
              </p>
              {selectedVenues.length === 1 ? (
                <p className="text-sm text-ink-3">
                  {selectedVenues[0].name} is shortlisted &mdash; select at least
                  one more venue to compare side by side.
                </p>
              ) : null}
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={handleBrowseExplorer}
              className="border-line-strong bg-transparent text-ink hover:bg-paper-2"
            >
              Browse explorer
            </Button>
          </div>
        ) : (
          <div className="mt-10 overflow-x-auto scroll-pl-36 snap-x snap-proximity border-y border-line sm:scroll-pl-44">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Side-by-side comparison of selected venues
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th
                    scope="col"
                    className="sticky left-0 z-10 w-36 min-w-36 bg-paper py-5 pr-4 align-bottom text-xs font-semibold uppercase tracking-[0.14em] text-ink-3 sm:w-44 sm:min-w-44"
                  >
                    Specification
                  </th>
                  {selectedVenues.map((venue) => (
                    <th
                      key={venue.id}
                      scope="col"
                      className="min-w-[210px] snap-start px-4 py-5 align-top font-normal"
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={spring}
                        className="flex flex-col gap-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="w-20 shrink-0">
                            <ArchImage
                              src={venue.images[0].src}
                              alt={venue.images[0].alt}
                              sizes="80px"
                              aspectClassName="aspect-[4/5]"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(venue.id)}
                            aria-label={`Remove ${venue.name} from comparison`}
                            className="inline-flex size-8 items-center justify-center rounded-full border border-line text-ink-3 transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                          >
                            <X className="size-4" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="font-display text-xl font-normal text-ink">
                          {venue.name}
                        </p>
                      </motion.div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                <tr>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-paper py-4 pr-4 font-medium text-ink-2"
                  >
                    City &amp; area
                  </th>
                  {selectedVenues.map((venue) => (
                    <td key={venue.id} className="px-4 py-4 text-ink">
                      {venue.area}, {venue.city}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-paper py-4 pr-4 font-medium text-ink-2"
                  >
                    Venue type
                  </th>
                  {selectedVenues.map((venue) => (
                    <td key={venue.id} className="px-4 py-4 text-ink">
                      {venue.venueType}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-paper py-4 pr-4 font-medium text-ink-2"
                  >
                    Capacity
                  </th>
                  {selectedVenues.map((venue) => (
                    <td key={venue.id} className="px-4 py-4 text-ink">
                      {venue.capacity.min}&ndash;{venue.capacity.max} guests
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-paper py-4 pr-4 font-medium text-ink-2"
                  >
                    Price per plate
                  </th>
                  {selectedVenues.map((venue) => {
                    const isBestValue =
                      lowestPricePerPlate !== null &&
                      venue.pricePerPlate === lowestPricePerPlate;
                    return (
                      <td key={venue.id} className="px-4 py-4 text-ink">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-medium">
                            {formatINR(venue.pricePerPlate)}
                          </span>
                          {isBestValue ? (
                            <motion.span
                              initial={{ scale: 0.85, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={spring}
                              className="inline-flex items-center rounded-full border border-brass/40 bg-brass/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-brass-deep"
                            >
                              Best value
                            </motion.span>
                          ) : null}
                        </div>
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-paper py-4 pr-4 font-medium text-ink-2"
                  >
                    Rental fee
                  </th>
                  {selectedVenues.map((venue) => (
                    <td key={venue.id} className="px-4 py-4 text-ink">
                      {formatINR(venue.rentalFee)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-paper py-4 pr-4 font-medium text-ink-2"
                  >
                    Rating
                  </th>
                  {selectedVenues.map((venue) => (
                    <td key={venue.id} className="px-4 py-4 text-ink">
                      {venue.rating.toFixed(1)} ({venue.reviewCount} reviews)
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-paper py-4 pr-4 align-top font-medium text-ink-2"
                  >
                    Amenities
                  </th>
                  {selectedVenues.map((venue) => (
                    <td key={venue.id} className="px-4 py-4 align-top">
                      <ul className="space-y-1.5">
                        {AMENITIES.map((amenity) => {
                          const included = venue.amenities.includes(amenity);
                          return (
                            <li
                              key={amenity}
                              className="flex items-center gap-2 text-xs"
                            >
                              {included ? (
                                <Check
                                  className="size-3.5 shrink-0 text-forest"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Minus
                                  className="size-3.5 shrink-0 text-ink-3"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="sr-only">
                                {included ? 'Included:' : 'Not included:'}
                              </span>
                              <span
                                className={
                                  included ? 'text-ink' : 'text-ink-3'
                                }
                              >
                                {AMENITY_LABELS[amenity]}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-paper py-4 pr-4 align-top font-medium text-ink-2"
                  >
                    Highlights
                  </th>
                  {selectedVenues.map((venue) => (
                    <td
                      key={venue.id}
                      className="px-4 py-4 align-top text-ink-2"
                    >
                      <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed">
                        {venue.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-paper py-5 pr-4 font-medium text-ink-2"
                  >
                    Next step
                  </th>
                  {selectedVenues.map((venue) => (
                    <td key={venue.id} className="px-4 py-5">
                      <Button
                        type="button"
                        onClick={() => selectVenueForEnquiry(venue.id)}
                        className="bg-forest text-paper hover:bg-forest-2"
                      >
                        Enquire
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}