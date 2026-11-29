'use client';

import { useState, type RefObject } from 'react';
import Image from 'next/image';
import { Check, Plus, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { ArchImageSkeleton } from '@/components/sections/explorer/grid-skeleton';
import { formatINR } from '@/lib/format';
import { MAX_STAGGER_ITEMS, STAGGER, dur, ease, spring } from '@/lib/motion';
import type { Venue } from '@/types/venue';

interface VenueCardProps {
  venue: Venue;
  index: number;
  compared: boolean;
  onSelect: (venue: Venue, trigger: HTMLButtonElement) => void;
  onToggleCompare: (venueId: string) => void;
  triggerRef?: RefObject<HTMLButtonElement | null>;
}

export function VenueCard({
  venue,
  index,
  compared,
  onSelect,
  onToggleCompare,
  triggerRef,
}: VenueCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const coverImage = venue.images[0];
  const staggerDelay = Math.min(index, MAX_STAGGER_ITEMS - 1) * STAGGER;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        layout: spring,
        opacity: { duration: dur.base, delay: staggerDelay, ease: ease.out },
        y: { duration: dur.enter, delay: staggerDelay, ease: ease.out },
      }}
      className="group relative"
    >
      <button
        type="button"
        aria-pressed={compared}
        aria-label={
          compared
            ? `Remove ${venue.name} from comparison`
            : `Add ${venue.name} to comparison`
        }
        onClick={(event) => {
          event.stopPropagation();
          onToggleCompare(venue.id);
        }}
        className={`absolute top-3.5 right-3.5 z-20 flex size-11 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
          compared
            ? 'border-forest bg-forest text-paper'
            : 'border-line-strong bg-paper/95 text-ink hover:border-forest hover:text-forest'
        }`}
      >
        {compared ? (
          <Check aria-hidden="true" strokeWidth={1.75} className="size-4" />
        ) : (
          <Plus aria-hidden="true" strokeWidth={1.75} className="size-4" />
        )}
      </button>

      <button
        ref={triggerRef}
        type="button"
        onClick={(event) => onSelect(venue, event.currentTarget)}
        className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full bg-paper-2">
          <ArchImageSkeleton
            className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 ${
              imageLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          />

          <Image
            src={coverImage.src}
            alt={coverImage.alt}
            fill
            sizes="(max-width: 767px) 92vw, (max-width: 1023px) 45vw, 30vw"
            onLoad={() => setImageLoaded(true)}
            className="object-cover saturate-[0.94] transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.03]"
          />
        </div>

        <div className="mt-4 border-t border-line pt-4">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-xl font-medium leading-[1.25] text-ink transition-colors [@media(hover:hover)]:group-hover:text-forest">
              {venue.name}
            </h3>

            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-ink [font-variant-numeric:lining-nums_tabular-nums]">
              <Star
                aria-hidden="true"
                className="size-3.5 fill-brass text-brass"
              />
              {venue.rating.toFixed(1)}
            </span>
          </div>

          <p className="mt-1 text-sm text-ink-3">
            {venue.area} · {venue.venueType}
          </p>

          <div className="mt-3 flex items-baseline justify-between gap-3 text-sm">
            <span className="text-ink-2 [font-variant-numeric:lining-nums_tabular-nums]">
              {venue.capacity.min}–{venue.capacity.max} guests
            </span>

            <span className="font-display text-lg font-normal text-ink [font-variant-numeric:lining-nums_tabular-nums]">
              {formatINR(venue.pricePerPlate)}
              <span className="font-sans text-xs text-ink-3"> / plate</span>
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}