'use client';

import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useLenis } from 'lenis/react';

export interface EnquiryIntent {
  readonly selectedVenueId: string | null;
  readonly guests: number | null;
}

interface EnquiryIntentContextValue extends EnquiryIntent {
  readonly selectVenueForEnquiry: (
    venueId: string,
    options?: { guests?: number | null },
  ) => void;
  readonly clearEnquiryIntent: () => void;
}

const EnquiryIntentContext = createContext<EnquiryIntentContextValue | null>(
  null,
);

export function EnquiryIntentProvider({ children }: { children: ReactNode }) {
  const lenis = useLenis();
  const [intent, setIntent] = useState<EnquiryIntent>({
    selectedVenueId: null,
    guests: null,
  });

  const selectVenueForEnquiry = useCallback(
    (venueId: string, options?: { guests?: number | null }) => {
      setIntent({
        selectedVenueId: venueId,
        guests: options?.guests ?? null,
      });

      const target = document.getElementById('enquire');
      if (!target) {
        return;
      }

      if (lenis) {
        lenis.scrollTo(target, { offset: -96 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [lenis],
  );

  const clearEnquiryIntent = useCallback(() => {
    setIntent({ selectedVenueId: null, guests: null });
  }, []);

  const value = useMemo<EnquiryIntentContextValue>(
    () => ({
      selectedVenueId: intent.selectedVenueId,
      guests: intent.guests,
      selectVenueForEnquiry,
      clearEnquiryIntent,
    }),
    [intent, selectVenueForEnquiry, clearEnquiryIntent],
  );

  return createElement(EnquiryIntentContext.Provider, { value }, children);
}

export function useEnquiryIntent(): EnquiryIntentContextValue {
  const context = useContext(EnquiryIntentContext);
  if (!context) {
    throw new Error(
      'useEnquiryIntent must be used within an EnquiryIntentProvider',
    );
  }
  return context;
}