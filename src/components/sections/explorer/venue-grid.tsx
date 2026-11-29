'use client';

import type { RefObject } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { VenueCard } from '@/components/sections/explorer/venue-card';
import type { Venue } from '@/types/venue';

interface VenueGridProps {
  venues: readonly Venue[];
  selectedVenueId: string | null;
  isCompared: (venueId: string) => boolean;
  onSelectVenue: (venue: Venue, trigger: HTMLButtonElement) => void;
  onToggleCompare: (venueId: string) => void;
  activeTriggerRef: RefObject<HTMLButtonElement | null>;
}

export function VenueGrid({
  venues,
  selectedVenueId,
  isCompared,
  onSelectVenue,
  onToggleCompare,
  activeTriggerRef,
}: VenueGridProps) {
  return (
    <motion.div
      layout
      className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
    >
      <AnimatePresence mode="popLayout">
        {venues.map((venue, index) => (
          <VenueCard
            key={venue.id}
            venue={venue}
            index={index}
            compared={isCompared(venue.id)}
            onSelect={onSelectVenue}
            onToggleCompare={onToggleCompare}
            triggerRef={
              venue.id === selectedVenueId ? activeTriggerRef : undefined
            }
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}