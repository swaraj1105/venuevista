'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { SmoothScroll } from '@/components/providers/smooth-scroll';
import { Toaster } from '@/components/ui/sonner';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      {children}
      <Toaster />
    </MotionConfig>
  );
}