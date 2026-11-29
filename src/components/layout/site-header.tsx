'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const NAV_LINKS = [
  { href: '#venues', label: 'Venues' },
  { href: '#explorer', label: 'Explorer' },
  { href: '#compare', label: 'Compare' },
  { href: '#packages', label: 'Packages' },
  { href: '#how-it-works', label: 'How it works' },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled ? 'border-line bg-paper' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8 lg:px-12">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-display text-2xl tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          Venue<span className="italic">Vista</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center text-sm text-ink-2 transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            className="hidden min-h-11 rounded-full bg-forest px-6 text-sm font-medium text-paper hover:bg-forest-2 sm:inline-flex"
          >
            <a href="#enquire">Enquire</a>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                className="min-h-11 px-3 text-sm font-medium text-ink hover:bg-paper-2 hover:text-forest lg:hidden"
                aria-label="Open navigation menu"
              >
                Menu
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              data-lenis-prevent
              className="flex h-dvh w-full max-w-none flex-col justify-between border-none bg-paper p-6 sm:max-w-none md:p-10"
            >
              <div>
                <SheetHeader className="p-0 text-left">
                  <SheetTitle className="font-display text-2xl font-normal tracking-tight text-ink">
                    Venue<span className="italic">Vista</span>
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Primary section navigation
                  </SheetDescription>
                </SheetHeader>

                <nav
                  aria-label="Mobile navigation"
                  className="mt-10 flex flex-col divide-y divide-line border-y border-line"
                >
                  {NAV_LINKS.map((item) => (
                    <SheetClose key={item.href} asChild>
                      <a
                        href={item.href}
                        className="flex min-h-14 items-center justify-between py-3 font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] tracking-[-0.01em] text-ink transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                      >
                        <span>{item.label}</span>
                        <span aria-hidden="true" className="text-base text-brass-deep">
                          →
                        </span>
                      </a>
                    </SheetClose>
                  ))}
                </nav>
              </div>

              <div className="pt-6">
                <SheetClose asChild>
                  <Button
                    asChild
                    className="min-h-12 w-full rounded-full bg-forest text-base font-medium text-paper hover:bg-forest-2"
                  >
                    <a href="#enquire">Enquire now</a>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}