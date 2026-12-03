'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from 'next-themes';
import { SmoothScroll } from '@/components/providers/smooth-scroll';
import { Toaster } from '@/components/ui/sonner';
import { CompareProvider } from '@/hooks/use-compare';
import { EnquiryIntentProvider } from '@/hooks/use-enquiry-intent';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        <CompareProvider>
          <EnquiryIntentProvider>{children}</EnquiryIntentProvider>
        </CompareProvider>
        <Toaster />
      </MotionConfig>
    </ThemeProvider>
  );
}
