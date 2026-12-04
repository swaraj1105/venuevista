import { Check, ChevronDown } from 'lucide-react';
import { formatINR } from '@/lib/format';
import { calculateVenueEstimate, PACKAGE_TIERS, type PackageTierId } from '@/lib/pricing';
import type { Venue } from '@/types/venue';

interface PackagesProps {
  venue: Venue;
  selectedTierId: PackageTierId;
  onSelectTier: (tierId: PackageTierId) => void;
}

function PackageCards({ venue, selectedTierId, onSelectTier }: PackagesProps) {
  return (
    <div className="space-y-4">
      {PACKAGE_TIERS.map((tier) => {
        const selected = tier.id === selectedTierId;
        const perPlate = calculateVenueEstimate(venue, venue.capacity.min, tier.id).perPlate;

        return (
          <article
            key={tier.id}
            className={`grid gap-x-8 gap-y-4 border p-5 transition-colors sm:grid-cols-[10.5rem_1fr] sm:p-6 ${
              selected ? 'border-forest bg-paper-2' : 'border-line'
            }`}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
                Per plate
              </p>
              <p className="mt-1 font-display text-4xl font-normal leading-none text-ink [font-variant-numeric:lining-nums_tabular-nums]">
                {formatINR(perPlate)}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-brass-deep">
                {tier.upliftLabel}
              </p>
            </div>

            <div>
              <h3 className="font-display text-2xl font-normal text-ink">{tier.name}</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-ink-3">
                {tier.capacityNote}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">{tier.summary}</p>

              <ul className="mt-3 space-y-1.5 text-sm text-ink-2">
                {tier.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1 shrink-0 rounded-full bg-brass"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                aria-pressed={selected}
                onClick={() => onSelectTier(tier.id)}
                className={`mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                  selected
                    ? 'border-forest bg-forest text-paper'
                    : 'border-line-strong text-ink hover:bg-paper-2'
                }`}
              >
                {selected ? <Check aria-hidden="true" className="size-4" /> : null}
                {selected ? `${tier.name} selected` : `Use ${tier.name} in estimate`}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function Packages(props: PackagesProps) {
  return (
    <div>
      <p className="mb-4 text-xs uppercase tracking-[0.14em] text-ink-3">
        Rates at {props.venue.name}, {props.venue.city}. Tiers are fictional sample uplifts for
        planning.
      </p>

      <div className="hidden lg:block">
        <PackageCards {...props} />
      </div>

      <details className="group border-y border-line lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest [&::-webkit-details-marker]:hidden">
          <span>Compare Intimate, Signature &amp; Grand package tiers</span>
          <ChevronDown
            className="size-4 shrink-0 text-ink-3 transition-transform duration-200 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="pb-4">
          <PackageCards {...props} />
        </div>
      </details>
    </div>
  );
}
