'use client';

import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  BUDGET_MAX,
  DEFAULT_FILTERS,
  parseFiltersFromSearchParams,
  type VenueFilters,
} from '@/lib/filters';

function normalizeFilters(filters: VenueFilters): VenueFilters {
  return {
    type: filters.type,
    city: filters.city,
    guests: filters.guests,
    budget:
      filters.budget !== null && filters.budget < BUDGET_MAX
        ? filters.budget
        : null,
  };
}

function areFiltersEqual(a: VenueFilters, b: VenueFilters): boolean {
  return (
    a.type === b.type &&
    a.city === b.city &&
    a.guests === b.guests &&
    a.budget === b.budget
  );
}

function mirrorFiltersToUrl(filters: VenueFilters): void {
  const url = new URL(window.location.href);

  // Remove legacy 'event' param from Phase 4 triggers in favour of canonical 'type'.
  url.searchParams.delete('event');

  if (filters.type !== null) {
    url.searchParams.set('type', filters.type);
  } else {
    url.searchParams.delete('type');
  }

  if (filters.city !== null) {
    url.searchParams.set('city', filters.city);
  } else {
    url.searchParams.delete('city');
  }

  if (filters.guests !== null) {
    url.searchParams.set('guests', String(filters.guests));
  } else {
    url.searchParams.delete('guests');
  }

  if (filters.budget !== null && filters.budget < BUDGET_MAX) {
    url.searchParams.set('budget', String(filters.budget));
  } else {
    url.searchParams.delete('budget');
  }

  const nextSearch = url.searchParams.toString();
  const nextUrl = `${url.pathname}${nextSearch ? `?${nextSearch}` : ''}${url.hash}`;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

  if (nextUrl !== currentUrl) {
    window.history.replaceState(null, '', nextUrl);
  }
}

export function useVenueFilters() {
  const searchParams = useSearchParams();
  const [filters, setFiltersState] = useState<VenueFilters>(() =>
    parseFiltersFromSearchParams(searchParams),
  );

  const setFilter = useCallback(
    <K extends keyof VenueFilters>(key: K, value: VenueFilters[K]) => {
      setFiltersState((prev) => {
        const next = normalizeFilters({
          ...prev,
          [key]: value,
        });
        return areFiltersEqual(prev, next) ? prev : next;
      });
    },
    [],
  );

  const replaceFilters = useCallback((nextFilters: VenueFilters) => {
    const normalized = normalizeFilters(nextFilters);
    setFiltersState((prev) =>
      areFiltersEqual(prev, normalized) ? prev : normalized,
    );
  }, []);

  const resetFilters = useCallback(() => {
    setFiltersState((prev) =>
      areFiltersEqual(prev, DEFAULT_FILTERS) ? prev : DEFAULT_FILTERS,
    );
  }, []);

  useEffect(() => {
    mirrorFiltersToUrl(filters);
  }, [filters]);

  useEffect(() => {
    function syncFromBrowserUrl() {
      const params = new URLSearchParams(window.location.search);
      const parsed = parseFiltersFromSearchParams(params);
      setFiltersState((prev) => (areFiltersEqual(prev, parsed) ? prev : parsed));
    }

    window.addEventListener('venuevista:filter', syncFromBrowserUrl);
    window.addEventListener('popstate', syncFromBrowserUrl);

    return () => {
      window.removeEventListener('venuevista:filter', syncFromBrowserUrl);
      window.removeEventListener('popstate', syncFromBrowserUrl);
    };
  }, []);

  return {
    filters,
    setFilter,
    replaceFilters,
    resetFilters,
  };
}