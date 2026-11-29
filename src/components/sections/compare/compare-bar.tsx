'use client';

import { useMemo } from 'react';
import { useLenis } from 'lenis/react';
import { AnimatePresence, motion } from 'motion/react';
import { ArchImage } from '@/components/shared/arch-image';
import { venues } from '@/data/venues';
import { useCompare } from '@/hooks/use-compare';
import { spring } from '@/lib/motion';
import type { Venue } from '@/types/venue';

const ALL_VENUES: readonly Venue[] = venues;

export function CompareBar() {
  const { ids, clear } = useCompare();
  const lenis = useLenis();

  const selectedVenues = useMemo(
    () =>
      ids
        .map((id) => ALL_VENUES.find((venue) => venue.id === id))
        .filter((venue): venue is Venue => venue !== undefined),
    [ids],
  );

  function handleJumpToCompare() {
    const target = document.getElementById('compare');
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
    <AnimatePresence>
      {selectedVenues.length > 0 ? (
        <motion.aside
          aria-label="Selected venues for comparison"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={spring}
          className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4"
        >
          <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-line-strong bg-paper px-3.5 py-2 shadow-[var(--shadow-float)]">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {selectedVenues.map((venue) => (
                <div key={venue.id} className="w-7 shrink-0">
                  <ArchImage
                    src={venue.images[0].src}
                    alt=""
                    sizes="28px"
                    aspectClassName="aspect-[4/5]"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleJumpToCompare}
              className="rounded-full bg-forest px-4 py-1.5 text-xs font-medium tracking-wide text-paper transition-colors hover:bg-forest-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Compare ({selectedVenues.length})
            </button>

            <button
              type="button"
              onClick={clear}
              className="px-1.5 py-1 text-xs font-medium text-ink-2 underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Clear
            </button>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}