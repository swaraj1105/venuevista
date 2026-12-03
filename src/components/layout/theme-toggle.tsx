'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

const subscribe = () => () => {};

/** Light / dark switch. Defaults to the device setting until the person picks one. */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  // The server cannot know the theme, so render a neutral button until mounted.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const isDark = mounted && resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={cn(
        'relative inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest',
        className,
      )}
    >
      <Sun
        aria-hidden="true"
        className="size-[18px] scale-0 -rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0 motion-reduce:transition-none"
      />
      <Moon
        aria-hidden="true"
        className="absolute size-[18px] scale-100 rotate-0 transition-transform duration-300 dark:scale-0 dark:rotate-90 motion-reduce:transition-none"
      />
    </button>
  );
}
