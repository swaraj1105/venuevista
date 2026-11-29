'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { MAX_STAGGER_ITEMS, STAGGER, dur, ease } from '@/lib/motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  y?: number;
  index?: number;
  delay?: number;
  duration?: number;
  aboveFold?: boolean;
}

export function Reveal({
  children,
  className,
  y = 16,
  index = 0,
  delay = 0,
  duration = dur.enter,
  aboveFold = false,
}: RevealProps) {
  const clampedIndex = Math.min(Math.max(index, 0), MAX_STAGGER_ITEMS - 1);
  const computedDelay = delay + clampedIndex * STAGGER;

  if (aboveFold) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 1, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration,
          delay: computedDelay,
          ease: ease.out,
        }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-48px' }}
      transition={{
        duration,
        delay: computedDelay,
        ease: ease.out,
      }}
    >
      {children}
    </motion.div>
  );
}