'use client';

import { useSyncExternalStore } from 'react';
import { Lenis } from 'lenis/react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const TOUCH_ONLY_QUERY = '(hover: none) and (pointer: coarse)';

function subscribeToMediaQueries(onStoreChange: () => void): () => void {
  const reducedMotionMedia = window.matchMedia(REDUCED_MOTION_QUERY);
  const touchOnlyMedia = window.matchMedia(TOUCH_ONLY_QUERY);

  reducedMotionMedia.addEventListener('change', onStoreChange);
  touchOnlyMedia.addEventListener('change', onStoreChange);

  return () => {
    reducedMotionMedia.removeEventListener('change', onStoreChange);
    touchOnlyMedia.removeEventListener('change', onStoreChange);
  };
}

function getShouldMountLenis(): boolean {
  const prefersReducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
  const isTouchOnly = window.matchMedia(TOUCH_ONLY_QUERY).matches;
  return !prefersReducedMotion && !isTouchOnly;
}

function getServerSnapshot(): boolean {
  return false;
}

export function SmoothScroll() {
  const shouldMount = useSyncExternalStore(
    subscribeToMediaQueries,
    getShouldMountLenis,
    getServerSnapshot,
  );

  if (!shouldMount) {
    return null;
  }

  return <Lenis root />;
}