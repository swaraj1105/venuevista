'use client';

import { motion } from 'motion/react';
import { dur, ease } from '@/lib/motion';

interface SectionHeadingProps {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  headingId?: string;
  tone?: 'light' | 'forest';
  className?: string;
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  headingId,
  tone = 'light',
  className,
}: SectionHeadingProps) {
  const isForest = tone === 'forest';

  return (
    <div className={className}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.16em] ${
          isForest ? 'text-brass-light' : 'text-brass-deep'
        }`}
      >
        {number} — {eyebrow}
      </p>

      <motion.div
        aria-hidden="true"
        className="mt-4 h-px w-16 origin-left bg-brass"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-48px' }}
        transition={{ duration: dur.enter, ease: ease.out }}
      />

      <motion.h2
        id={headingId}
        className={`mt-6 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-light leading-[1.02] tracking-[-0.015em] ${
          isForest ? 'text-paper' : 'text-ink'
        }`}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-48px' }}
        transition={{ duration: dur.enter, delay: 0.06, ease: ease.out }}
      >
        {title}
      </motion.h2>

      {description ? (
        <motion.p
          className={`mt-4 max-w-2xl text-lg leading-[1.7] ${
            isForest ? 'text-paper-2' : 'text-ink-2'
          }`}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-48px' }}
          transition={{ duration: dur.enter, delay: 0.12, ease: ease.out }}
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}