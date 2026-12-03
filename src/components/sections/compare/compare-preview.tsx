import { ArchImage } from '@/components/shared/arch-image';
import { Button } from '@/components/ui/button';
import { formatINR } from '@/lib/format';
import type { Venue } from '@/types/venue';

interface ComparePreviewProps {
  /** Three venues shown as a faded sample of the table. */
  sampleVenues: readonly Venue[];
  shortlistedName: string | null;
  onBrowse: () => void;
  onTryExample: () => void;
}

const ROWS: readonly {
  label: string;
  value: (venue: Venue) => string;
}[] = [
  { label: 'City & area', value: (venue) => `${venue.area}, ${venue.city}` },
  {
    label: 'Capacity',
    value: (venue) => `${venue.capacity.min}–${venue.capacity.max} guests`,
  },
  { label: 'Price per plate', value: (venue) => formatINR(venue.pricePerPlate) },
  { label: 'Rental fee', value: (venue) => formatINR(venue.rentalFee) },
  {
    label: 'Rating',
    value: (venue) => `${venue.rating.toFixed(1)} (${venue.reviewCount} reviews)`,
  },
];

const COLUMNS =
  'grid grid-cols-[6.5rem_repeat(2,minmax(0,1fr))] sm:grid-cols-[11rem_repeat(3,minmax(0,1fr))]';

/** Shown instead of the table until two venues are shortlisted. */
export function ComparePreview({
  sampleVenues,
  shortlistedName,
  onBrowse,
  onTryExample,
}: ComparePreviewProps) {
  return (
    <div className="relative mt-10">
      {/* Decorative sample of the table, faded out towards the bottom. */}
      <div
        aria-hidden="true"
        inert
        className="pointer-events-none select-none overflow-hidden border-t border-line opacity-60 [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]"
      >
        <div className={`${COLUMNS} gap-x-4 border-b border-line py-5`}>
          <span className="self-end text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
            Specification
          </span>
          {sampleVenues.map((venue, index) => (
            <div
              key={venue.id}
              className={`flex flex-col gap-3 ${index === 2 ? 'hidden sm:flex' : ''}`}
            >
              <div className="w-14 sm:w-20">
                <ArchImage
                  src={venue.images[0].src}
                  alt=""
                  sizes="80px"
                  aspectClassName="aspect-[4/5]"
                />
              </div>
              <p className="font-display text-base text-ink sm:text-xl">{venue.name}</p>
            </div>
          ))}
        </div>

        {ROWS.map((row) => (
          <div key={row.label} className={`${COLUMNS} gap-x-4 border-b border-line py-4 text-sm`}>
            <span className="font-medium text-ink-2">{row.label}</span>
            {sampleVenues.map((venue, index) => (
              <span key={venue.id} className={`text-ink ${index === 2 ? 'hidden sm:block' : ''}`}>
                {row.value(venue)}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="absolute inset-0 flex items-end justify-center px-2 pb-4 sm:pb-8">
        <div className="w-full max-w-md border border-line-strong bg-paper/95 p-6 text-center shadow-[var(--shadow-float)] backdrop-blur-sm sm:p-8">
          <p className="font-display text-2xl font-normal text-ink">
            {shortlistedName ? 'One more to compare' : 'Nothing to compare yet'}
          </p>
          <p className="mt-3 text-base leading-[1.6] text-ink-2">
            {shortlistedName
              ? `${shortlistedName} is on your list. Add one or two more venues from the explorer and they line up here.`
              : 'Add two or three venues from the explorer and they line up here, side by side.'}
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              onClick={onBrowse}
              className="min-h-11 rounded-full bg-forest px-6 text-sm font-medium text-paper hover:bg-forest-2"
            >
              Browse venues
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onTryExample}
              className="min-h-11 rounded-full border-line-strong bg-transparent px-6 text-sm font-medium text-ink hover:bg-paper-2"
            >
              Try with three examples
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
