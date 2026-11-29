'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { EmptyState } from '@/components/sections/explorer/empty-state';
import { FilterBar } from '@/components/sections/explorer/filter-bar';
import { VenueGrid } from '@/components/sections/explorer/venue-grid';
import { VenueSheet } from '@/components/sections/explorer/venue-sheet';
import { SectionHeading } from '@/components/shared/section-heading';
import { venues } from '@/data/venues';
import { useCompare } from '@/hooks/use-compare';
import { useVenueFilters } from '@/hooks/use-venue-filters';
import { buildFilterSuggestions, filterVenues } from '@/lib/filters';
import type { Venue } from '@/types/venue';

function findVenueById(venueId: string | null): Venue | null {
  if (!venueId) {
    return null;
  }

  return venues.find((venue) => venue.id === venueId) ?? null;
}

function syncVenueParamToUrl(venueId: string | null): void {
  const url = new URL(window.location.href);

  if (venueId) {
    url.searchParams.set('venue', venueId);
  } else {
    url.searchParams.delete('venue');
  }

  const nextSearch = url.searchParams.toString();
  const nextUrl = `${url.pathname}${nextSearch ? `?${nextSearch}` : ''}${url.hash}`;
  window.history.replaceState(null, '', nextUrl);
}

export function Explorer() {
  const searchParams = useSearchParams();
  const { filters, setFilter, replaceFilters, resetFilters } =
    useVenueFilters();
  const { isSelected, toggle } = useCompare();

  const [selectedVenueId, setSelectedVenueId] = useState<string | null>(() => {
    const initialId = searchParams.get('venue');
    return findVenueById(initialId)?.id ?? null;
  });

  const activeTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredVenues = useMemo(
    () => filterVenues(venues, filters),
    [filters],
  );

  const suggestions = useMemo(
    () =>
      filteredVenues.length === 0
        ? buildFilterSuggestions(venues, filters)
        : [],
    [filteredVenues.length, filters],
  );

  const activeVenue = useMemo(
    () => findVenueById(selectedVenueId),
    [selectedVenueId],
  );

  const handleSelectVenue = useCallback(
    (venue: Venue, trigger: HTMLButtonElement) => {
      activeTriggerRef.current = trigger;
      setSelectedVenueId(venue.id);
      syncVenueParamToUrl(venue.id);
    },
    [],
  );

  const handleCloseSheet = useCallback(() => {
    setSelectedVenueId(null);
    syncVenueParamToUrl(null);
  }, []);

  useEffect(() => {
    function handleExternalVenueOpen(event: Event) {
      const customEvent = event as CustomEvent<{ venueId?: string }>;
      const requestedId =
        customEvent.detail?.venueId ??
        new URLSearchParams(window.location.search).get('venue');
      const matched = findVenueById(requestedId ?? null);

      if (matched) {
        setSelectedVenueId(matched.id);
      }
    }

    function handlePopState() {
      const urlVenueId = new URLSearchParams(window.location.search).get(
        'venue',
      );
      setSelectedVenueId(findVenueById(urlVenueId)?.id ?? null);
    }

    window.addEventListener('venuevista:explorer', handleExternalVenueOpen);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener(
        'venuevista:explorer',
        handleExternalVenueOpen,
      );
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-[var(--section-y)] md:px-8 lg:px-12">
      <SectionHeading
        number="04"
        eyebrow="Venue catalogue"
        title="Explore every room."
        description="Filter by celebration format, city, guest count, and per-plate ceiling."
        headingId="explorer-heading"
      />

      <div className="mt-10">
        <FilterBar
          filters={filters}
          resultCount={filteredVenues.length}
          totalCount={venues.length}
          onChangeFilter={setFilter}
          onClearAll={resetFilters}
        />
      </div>

      {filteredVenues.length > 0 ? (
        <VenueGrid
          venues={filteredVenues}
          selectedVenueId={selectedVenueId}
          isCompared={isSelected}
          onSelectVenue={handleSelectVenue}
          onToggleCompare={toggle}
          activeTriggerRef={activeTriggerRef}
        />
      ) : (
        <div className="mt-8">
          <EmptyState
            suggestions={suggestions}
            onApplySuggestion={replaceFilters}
            onClearAll={resetFilters}
          />
        </div>
      )}

      <VenueSheet
        venue={activeVenue}
        compared={activeVenue ? isSelected(activeVenue.id) : false}
        onClose={handleCloseSheet}
        onToggleCompare={toggle}
        returnFocusRef={activeTriggerRef}
      />
    </div>
  );
}