'use client';

import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';
import { toast } from 'sonner';

export const MAX_COMPARE_VENUES = 3;

interface CompareState {
  readonly ids: string[];
}

type CompareAction =
  | { type: 'TOGGLE'; venueId: string }
  | { type: 'REMOVE'; venueId: string }
  | { type: 'CLEAR' };

interface CompareContextValue {
  readonly ids: string[];
  readonly isFull: boolean;
  readonly isSelected: (venueId: string) => boolean;
  readonly toggle: (venueId: string) => void;
  readonly remove: (venueId: string) => void;
  readonly clear: () => void;
}

const CompareContext = createContext<CompareContextValue | null>(null);

function compareReducer(
  state: CompareState,
  action: CompareAction,
): CompareState {
  switch (action.type) {
    case 'TOGGLE': {
      if (state.ids.includes(action.venueId)) {
        return {
          ids: state.ids.filter((id) => id !== action.venueId),
        };
      }
      if (state.ids.length >= MAX_COMPARE_VENUES) {
        return state;
      }
      return {
        ids: [...state.ids, action.venueId],
      };
    }
    case 'REMOVE': {
      return {
        ids: state.ids.filter((id) => id !== action.venueId),
      };
    }
    case 'CLEAR': {
      return state.ids.length === 0 ? state : { ids: [] };
    }
  }
}

export function CompareProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(compareReducer, { ids: [] });

  const isFull = state.ids.length >= MAX_COMPARE_VENUES;

  const isSelected = useCallback(
    (venueId: string) => state.ids.includes(venueId),
    [state.ids],
  );

  const toggle = useCallback(
    (venueId: string) => {
      if (
        !state.ids.includes(venueId) &&
        state.ids.length >= MAX_COMPARE_VENUES
      ) {
        toast('You can compare up to 3 venues at a time.');
        return;
      }
      dispatch({ type: 'TOGGLE', venueId });
    },
    [state.ids],
  );

  const remove = useCallback((venueId: string) => {
    dispatch({ type: 'REMOVE', venueId });
  }, []);

  const clear = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  const value = useMemo<CompareContextValue>(
    () => ({
      ids: state.ids,
      isFull,
      isSelected,
      toggle,
      remove,
      clear,
    }),
    [state.ids, isFull, isSelected, toggle, remove, clear],
  );

  return createElement(CompareContext.Provider, { value }, children);
}

export function useCompare(): CompareContextValue {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
}