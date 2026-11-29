import {
  CITIES,
  EVENT_TYPES,
  type City,
  type EventType,
  type Venue,
} from '@/types/venue';

export const GUESTS_MIN = 10;
export const GUESTS_MAX = 1000;
export const GUESTS_STEP = 10;

export const BUDGET_MIN = 800;
export const BUDGET_MAX = 4000;
export const BUDGET_STEP = 100;

export interface VenueFilters {
  type: EventType | null;
  city: City | null;
  guests: number | null;
  budget: number | null;
}

export const DEFAULT_FILTERS: VenueFilters = {
  type: null,
  city: null,
  guests: null,
  budget: null,
};

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  wedding: 'Weddings',
  reception: 'Receptions',
  engagement: 'Engagements',
  corporate: 'Corporate',
  birthday: 'Birthdays',
  'private-party': 'Private parties',
};

export interface FilterSuggestion {
  key: keyof VenueFilters;
  label: string;
  count: number;
  nextFilters: VenueFilters;
}

const STRICT_INTEGER_PATTERN = /^\d+$/;

export function parseEventTypeParam(value: string | null): EventType | null {
  if (!value) {
    return null;
  }

  return EVENT_TYPES.find((eventType) => eventType === value) ?? null;
}

export function parseCityParam(value: string | null): City | null {
  if (!value) {
    return null;
  }

  return CITIES.find((city) => city === value) ?? null;
}

export function parseGuestsParam(value: string | null): number | null {
  if (!value || !STRICT_INTEGER_PATTERN.test(value)) {
    return null;
  }

  const parsed = Number.parseInt(value, 10);
  if (parsed < GUESTS_MIN || parsed > GUESTS_MAX) {
    return null;
  }

  return parsed;
}

export function parseBudgetParam(value: string | null): number | null {
  if (!value || !STRICT_INTEGER_PATTERN.test(value)) {
    return null;
  }

  const parsed = Number.parseInt(value, 10);
  if (parsed < BUDGET_MIN || parsed >= BUDGET_MAX) {
    return null;
  }

  return parsed;
}

export function parseFiltersFromSearchParams(
  params: Pick<URLSearchParams, 'get'>,
): VenueFilters {
  const rawType = params.get('type') ?? params.get('event');

  return {
    type: parseEventTypeParam(rawType),
    city: parseCityParam(params.get('city')),
    guests: parseGuestsParam(params.get('guests')),
    budget: parseBudgetParam(params.get('budget')),
  };
}

export function filterVenues(
  allVenues: readonly Venue[],
  filters: VenueFilters,
): Venue[] {
  const effectiveBudget =
    filters.budget !== null && filters.budget < BUDGET_MAX
      ? filters.budget
      : null;

  return allVenues
    .filter((venue) => {
      if (filters.type !== null && !venue.eventTypes.includes(filters.type)) {
        return false;
      }

      if (filters.city !== null && venue.city !== filters.city) {
        return false;
      }

      if (
        filters.guests !== null &&
        (filters.guests < venue.capacity.min ||
          filters.guests > venue.capacity.max)
      ) {
        return false;
      }

      if (
        effectiveBudget !== null &&
        venue.pricePerPlate > effectiveBudget
      ) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (a.featured !== b.featured) {
        return a.featured ? -1 : 1;
      }

      return b.rating - a.rating;
    });
}

export function countActiveFilters(filters: VenueFilters): number {
  let count = 0;

  if (filters.type !== null) {
    count += 1;
  }
  if (filters.city !== null) {
    count += 1;
  }
  if (filters.guests !== null) {
    count += 1;
  }
  if (filters.budget !== null && filters.budget < BUDGET_MAX) {
    count += 1;
  }

  return count;
}

export function hasActiveFilters(filters: VenueFilters): boolean {
  return countActiveFilters(filters) > 0;
}

function formatSuggestionLabel(key: keyof VenueFilters, count: number): string {
  const noun = count === 1 ? 'venue' : 'venues';

  switch (key) {
    case 'budget':
      return `Remove the budget limit: ${count} ${noun}`;
    case 'guests':
      return `Remove the guest count: ${count} ${noun}`;
    case 'city':
      return `Search all cities: ${count} ${noun}`;
    case 'type':
      return `Show all event types: ${count} ${noun}`;
  }
}

export function buildFilterSuggestions(
  allVenues: readonly Venue[],
  filters: VenueFilters,
): FilterSuggestion[] {
  const keys: readonly (keyof VenueFilters)[] = [
    'budget',
    'guests',
    'city',
    'type',
  ];

  const suggestions: FilterSuggestion[] = [];

  for (const key of keys) {
    const isBudgetActive =
      key === 'budget' &&
      filters.budget !== null &&
      filters.budget < BUDGET_MAX;
    const isOtherActive = key !== 'budget' && filters[key] !== null;

    if (!isBudgetActive && !isOtherActive) {
      continue;
    }

    const nextFilters: VenueFilters = {
      ...filters,
      [key]: null,
    };

    const count = filterVenues(allVenues, nextFilters).length;
    if (count > 0) {
      suggestions.push({
        key,
        label: formatSuggestionLabel(key, count),
        count,
        nextFilters,
      });
    }
  }

  return suggestions
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);
}