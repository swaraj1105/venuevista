'use client';

import { motion } from 'motion/react';
import type { FilterSuggestion, VenueFilters } from '@/lib/filters';
import { dur, ease } from '@/lib/motion';

interface EmptyStateProps {
  suggestions: readonly FilterSuggestion[];
  onApplySuggestion: (nextFilters: VenueFilters) => void;
  onClearAll: () => void;
}

export function EmptyState({
  suggestions,
  onApplySuggestion,
  onClearAll,
}: EmptyStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center border-y border-line px-4 py-16 text-center md:py-24"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 120 150"
        className="h-32 w-24 text-brass"
        fill="none"
      >
        <motion.path
          d="M 12 146 L 12 60 A 48 48 0 0 1 108 60 L 108 146 Z"
          stroke="currentColor"
          strokeWidth={1.25}
          initial={{ pathLength: 0, opacity: 0.35 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: dur.hero, ease: ease.out }}
        />
      </svg>

      <h3 className="mt-6 font-display text-2xl font-normal text-ink md:text-3xl">
        No venue fits all four filters.
      </h3>

      <p className="mt-2 max-w-md text-sm leading-[1.6] text-ink-2">
        Relax a single constraint to reopen matching rooms, or reset all
        filters to browse the full catalogue.
      </p>

      {suggestions.length > 0 ? (
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion.key}
              type="button"
              onClick={() => onApplySuggestion(suggestion.nextFilters)}
              className="min-h-11 cursor-pointer rounded-full border border-line-strong bg-paper px-5 py-2 text-sm text-ink transition-colors hover:border-forest hover:bg-paper-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              {suggestion.label}
            </button>
          ))}
        </div>
      ) : null}

      <button
        type="button"
        onClick={onClearAll}
        className="mt-5 min-h-11 cursor-pointer rounded-full bg-forest px-6 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-forest-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        Clear all
      </button>
    </div>
  );
}