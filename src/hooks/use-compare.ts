'use client';

import { useCallback, useState } from 'react';
import { toast } from 'sonner';

export const MAX_COMPARE_VENUES = 3;

export function useCompare() {
  const [ids, setIds] = useState<string[]>([]);

  const isFull = ids.length >= MAX_COMPARE_VENUES;

  const isSelected = useCallback(
    (venueId: string) => ids.includes(venueId),
    [ids],
  );

  const toggle = useCallback((venueId: string) => {
    setIds((prev) => {
      if (prev.includes(venueId)) {
        return prev.filter((id) => id !== venueId);
      }

      if (prev.length >= MAX_COMPARE_VENUES) {
        toast('You can compare up to 3 venues at a time.');
        return prev;
      }

      return [...prev, venueId];
    });
  }, []);

  const remove = useCallback((venueId: string) => {
    setIds((prev) => prev.filter((id) => id !== venueId));
  }, []);

  const clear = useCallback(() => {
    setIds([]);
  }, []);

  return {
    ids,
    isFull,
    isSelected,
    toggle,
    remove,
    clear,
  };
}