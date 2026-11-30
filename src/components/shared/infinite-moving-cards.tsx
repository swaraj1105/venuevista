'use client';

/**
 * Infinite Moving Cards, borrowed from Aceternity UI.
 * Source:  https://ui.aceternity.com/components/infinite-moving-cards
 * Licence: Aceternity UI License, https://ui.aceternity.com/licence
 *          (end products allowed, no redistribution as components).
 *          The licence text was not readable when this file was added; confirm
 *          it yourself before submitting. The component page showed its full
 *          source with no Pro lock.
 * Imports: react, lucide-react and @/lib/utils only (no extra dependencies).
 *
 * Local changes (the public props items / direction / speed / pauseOnHover /
 * className are kept):
 *  - The duplicate set is rendered by React and hidden from assistive tech,
 *    instead of cloning DOM nodes in an effect (that double-appended under
 *    React Strict Mode and edited the DOM behind React's back).
 *  - Speed and direction are inline CSS variables, so the animation starts in
 *    the server HTML with no layout shift.
 *  - Light theme only; classes use the VenueVista tokens (paper, ink, line).
 *  - Added a visible pause button (WCAG 2.2.2) and a prefers-reduced-motion
 *    fallback: a static, horizontally scrollable row with no duplicate set.
 *  - Optional `initials` and `detail` fields on each item, and a `label`.
 * The `scroll` keyframes live in src/app/globals.css.
 */

import { useState, type CSSProperties } from 'react';
import { Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface MovingCardItem {
  quote: string;
  name: string;
  title: string;
  initials?: string;
  detail?: string;
}

const DURATION = { fast: '20s', normal: '40s', slow: '80s' } as const;

export function InfiniteMovingCards({
  items,
  direction = 'left',
  speed = 'fast',
  pauseOnHover = true,
  label,
  className,
}: {
  items: readonly MovingCardItem[];
  direction?: 'left' | 'right';
  speed?: 'fast' | 'normal' | 'slow';
  pauseOnHover?: boolean;
  label?: string;
  className?: string;
}) {
  const [paused, setPaused] = useState(false);

  const style = {
    '--animation-duration': DURATION[speed],
    '--animation-direction': direction === 'left' ? 'normal' : 'reverse',
    animationPlayState: paused ? 'paused' : undefined,
  } as CSSProperties;

  return (
    <div className={cn('group/marquee', className)}>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
        <ul
          aria-label={label}
          style={style}
          className={cn(
            'flex w-max min-w-full flex-nowrap items-stretch gap-4 py-4 animate-scroll motion-reduce:animate-none',
            pauseOnHover && 'group-hover/marquee:[animation-play-state:paused]',
          )}
        >
          {[false, true].map((isCopy) =>
            items.map((item) => (
              <li
                key={`${isCopy ? 'copy' : 'main'}-${item.name}`}
                aria-hidden={isCopy ? true : undefined}
                className={cn(
                  'flex w-[320px] max-w-[85vw] shrink-0 flex-col justify-between border border-line bg-paper px-7 py-6 md:w-[420px]',
                  isCopy && 'motion-reduce:hidden',
                )}
              >
                <figure className="flex h-full flex-col justify-between">
                  <blockquote className="font-display text-lg font-normal leading-[1.45] text-ink">
                    “{item.quote}”
                  </blockquote>

                  <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                    {item.initials ? (
                      <span
                        aria-hidden="true"
                        className="flex h-12 w-10 shrink-0 items-center justify-center rounded-t-full border border-line-strong bg-paper-2 font-display text-sm text-ink-2"
                      >
                        {item.initials}
                      </span>
                    ) : null}
                    <span className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-ink">{item.name}</span>
                      <span className="text-xs text-ink-2">{item.title}</span>
                      {item.detail ? (
                        <span className="text-xs text-ink-3">{item.detail}</span>
                      ) : null}
                    </span>
                  </figcaption>
                </figure>
              </li>
            )),
          )}
        </ul>
      </div>

      <div className="mt-2 flex justify-end motion-reduce:hidden">
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 px-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink-2 transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          {paused ? (
            <Play aria-hidden="true" className="size-3.5" />
          ) : (
            <Pause aria-hidden="true" className="size-3.5" />
          )}
          Pause scrolling
        </button>
      </div>
    </div>
  );
}
