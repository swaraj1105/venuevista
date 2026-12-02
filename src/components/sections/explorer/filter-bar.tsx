'use client';

import { useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import { SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import {
  BUDGET_MAX,
  BUDGET_MIN,
  BUDGET_STEP,
  EVENT_TYPE_LABELS,
  GUESTS_MAX,
  GUESTS_MIN,
  GUESTS_STEP,
  countActiveFilters,
  type VenueFilters,
} from '@/lib/filters';
import { useCompare } from '@/hooks/use-compare';
import { formatINR } from '@/lib/format';
import { CITIES, EVENT_TYPES, type City, type EventType } from '@/types/venue';

interface FilterBarProps {
  filters: VenueFilters;
  resultCount: number;
  totalCount: number;
  onChangeFilter: <K extends keyof VenueFilters>(
    key: K,
    value: VenueFilters[K],
  ) => void;
  onClearAll: () => void;
}

interface FilterControlsProps {
  filters: VenueFilters;
  onChangeFilter: FilterBarProps['onChangeFilter'];
  compact?: boolean;
}

function FilterControls({
  filters,
  onChangeFilter,
  compact = false,
}: FilterControlsProps) {
  const guestsLabel =
    filters.guests === null ? 'Any' : `${filters.guests} guests`;
  const budgetLabel =
    filters.budget === null || filters.budget >= BUDGET_MAX
      ? 'Any'
      : `Up to ${formatINR(filters.budget)}`;

  return (
    <div
      className={
        compact
          ? 'space-y-6'
          : 'grid grid-cols-12 items-end gap-x-6 gap-y-4'
      }
    >
      <div className={compact ? 'space-y-2' : 'col-span-9 space-y-2'}>
        <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-3">
          Event type
        </span>
        <ToggleGroup
          type="single"
          value={filters.type ?? 'any'}
          onValueChange={(value) =>
            onChangeFilter(
              'type',
              value && value !== 'any' ? (value as EventType) : null,
            )
          }
          aria-label="Filter by event type"
          className="flex w-full flex-wrap gap-1.5"
        >
          <ToggleGroupItem
            value="any"
            className="min-h-11 rounded-full border border-line bg-paper px-4 text-xs font-medium text-ink-2 data-[state=on]:border-forest data-[state=on]:bg-forest data-[state=on]:text-paper"
          >
            Any
          </ToggleGroupItem>
          {EVENT_TYPES.map((type) => (
            <ToggleGroupItem
              key={type}
              value={type}
              className="min-h-11 rounded-full border border-line bg-paper px-4 text-xs font-medium text-ink-2 data-[state=on]:border-forest data-[state=on]:bg-forest data-[state=on]:text-paper"
            >
              {EVENT_TYPE_LABELS[type]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className={compact ? 'space-y-2' : 'col-span-3 space-y-2'}>
        <label
          htmlFor={compact ? 'mobile-filter-city' : 'desktop-filter-city'}
          className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-3"
        >
          City
        </label>
        <Select
          value={filters.city ?? 'all'}
          onValueChange={(value) =>
            onChangeFilter('city', value === 'all' ? null : (value as City))
          }
        >
          <SelectTrigger
            id={compact ? 'mobile-filter-city' : 'desktop-filter-city'}
            className="h-11 w-full rounded-none border-0 border-b border-input bg-transparent! px-0 text-sm data-[size=default]:h-11 dark:bg-transparent! dark:hover:bg-transparent! text-ink shadow-none focus-visible:border-forest focus-visible:ring-0"
          >
            <SelectValue placeholder="All cities" />
          </SelectTrigger>
          <SelectContent className="border-line bg-paper text-ink">
            <SelectItem value="all">All cities</SelectItem>
            {CITIES.map((city) => (
              <SelectItem key={city} value={city}>
                {city}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className={compact ? 'space-y-3' : 'col-span-6 space-y-2.5'}>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-3">
            Guests
          </span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-ink [font-variant-numeric:lining-nums_tabular-nums]">
              {guestsLabel}
            </span>
            {filters.guests !== null ? (
              <button
                type="button"
                onClick={() => onChangeFilter('guests', null)}
                className="cursor-pointer text-xs text-brass-deep underline underline-offset-4 hover:text-forest"
              >
                Any
              </button>
            ) : null}
          </div>
        </div>
        <Slider
          min={GUESTS_MIN}
          max={GUESTS_MAX}
          step={GUESTS_STEP}
          value={[filters.guests ?? GUESTS_MIN]}
          onValueChange={([value]) => onChangeFilter('guests', value)}
          aria-label="Guest count"
          className="py-2"
        />
      </div>

      <div className={compact ? 'space-y-3' : 'col-span-6 space-y-2.5'}>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-3">
            Max per plate
          </span>
          <span className="text-sm font-medium text-ink [font-variant-numeric:lining-nums_tabular-nums]">
            {budgetLabel}
          </span>
        </div>
        <Slider
          min={BUDGET_MIN}
          max={BUDGET_MAX}
          step={BUDGET_STEP}
          value={[filters.budget ?? BUDGET_MAX]}
          onValueChange={([value]) =>
            onChangeFilter('budget', value >= BUDGET_MAX ? null : value)
          }
          aria-label="Maximum price per plate in rupees"
          className="py-2"
        />
      </div>
    </div>
  );
}

export function FilterBar({
  filters,
  resultCount,
  totalCount,
  onChangeFilter,
  onClearAll,
}: FilterBarProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [explorerInView, setExplorerInView] = useState(false);
  const scrollToResultsOnClose = useRef(false);
  const lenis = useLenis();
  const { ids: comparedIds } = useCompare();
  const activeCount = countActiveFilters(filters);

  // The pill only makes sense next to the results, so show it while the
  // explorer section is on screen (and keep it while its sheet is open).
  useEffect(() => {
    const explorer = document.getElementById('explorer');
    if (!explorer) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setExplorerInView(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(explorer);

    return () => observer.disconnect();
  }, []);

  const pillVisible = explorerInView || sheetOpen;

  function handleSheetOpenChange(nextOpen: boolean) {
    setSheetOpen(nextOpen);
    if (nextOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
  }

  // "Show N venues": close the sheet, then take the person to the results.
  function handleShowResults() {
    scrollToResultsOnClose.current = true;
    handleSheetOpenChange(false);
  }

  function scrollToResults() {
    const results = document.getElementById('explorer-results');
    if (!results) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (lenis) {
      lenis.scrollTo(results, { offset: -96, immediate: prefersReducedMotion });
    } else {
      results.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }

  return (
    <>
      <div className="hidden border-y border-line bg-paper py-5 lg:sticky lg:top-16 lg:z-30 lg:block">
        <FilterControls filters={filters} onChangeFilter={onChangeFilter} />
      </div>

      <div
        id="explorer-results"
        className="mt-6 flex scroll-mt-24 items-center justify-between gap-4 border-b border-line pb-4"
      >
        <p
          aria-live="polite"
          className="text-sm text-ink-2 [font-variant-numeric:lining-nums_tabular-nums]"
        >
          Showing <span className="font-medium text-ink">{resultCount}</span> of{' '}
          {totalCount}
        </p>

        {activeCount > 0 ? (
          <button
            type="button"
            onClick={onClearAll}
            className="min-h-11 cursor-pointer px-2 text-sm font-medium text-brass-deep underline underline-offset-4 transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Clear all
          </button>
        ) : null}
      </div>

      <Sheet open={sheetOpen} onOpenChange={handleSheetOpenChange}>
        <SheetTrigger asChild>
          <Button
            type="button"
            inert={!pillVisible}
            aria-hidden={pillVisible ? undefined : true}
            className={`fixed left-1/2 z-30 min-h-11 -translate-x-1/2 rounded-full bg-forest px-6 text-sm font-medium text-paper shadow-[var(--shadow-float)] transition-[opacity,translate,bottom] duration-300 hover:bg-forest-2 motion-reduce:transition-none lg:hidden ${
              comparedIds.length > 0 ? 'bottom-24' : 'bottom-5'
            } ${pillVisible ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
          >
            <SlidersHorizontal aria-hidden="true" className="mr-2 size-4" />
            {activeCount > 0 ? `Filters (${activeCount})` : 'Filters'}
          </Button>
        </SheetTrigger>

        <SheetContent
          side="bottom"
          data-lenis-prevent
          onCloseAutoFocus={(event) => {
            if (scrollToResultsOnClose.current) {
              scrollToResultsOnClose.current = false;
              event.preventDefault();
              scrollToResults();
            }
          }}
          className="max-h-[85dvh] overflow-y-auto rounded-t-2xl border-t border-line bg-paper p-6 text-ink"
        >
          <SheetHeader className="p-0 text-left">
            <SheetTitle className="font-display text-2xl font-normal text-ink">
              Filter venues
            </SheetTitle>
            <SheetDescription className="text-sm text-ink-2">
              Showing {resultCount} of {totalCount} spaces
            </SheetDescription>
          </SheetHeader>

          <div className="mt-6">
            <FilterControls
              filters={filters}
              onChangeFilter={onChangeFilter}
              compact
            />
          </div>

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClearAll}
              disabled={activeCount === 0}
              className="min-h-11 rounded-full border-line-strong bg-transparent px-5 text-sm text-ink"
            >
              Clear all
            </Button>
            <Button
              type="button"
              onClick={handleShowResults}
              className="min-h-11 rounded-full bg-forest px-6 text-sm font-medium text-paper hover:bg-forest-2"
            >
              Show {resultCount} {resultCount === 1 ? 'venue' : 'venues'}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}