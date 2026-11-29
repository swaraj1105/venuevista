'use client';

import { useEffect, useSyncExternalStore, type ComponentType, type RefObject } from 'react';
import { useLenis } from 'lenis/react';
import {
  Accessibility,
  BedDouble,
  Car,
  Check,
  KeyRound,
  Plus,
  Snowflake,
  Sparkles,
  Star,
  Utensils,
  Volume2,
  Wine,
  Zap,
} from 'lucide-react';
import { VenueGallery } from '@/components/sections/explorer/venue-gallery';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from '@/components/ui/sheet';
import { formatINR } from '@/lib/format';
import type { Amenity, Venue } from '@/types/venue';

interface VenueSheetProps {
  venue: Venue | null;
  compared: boolean;
  onClose: () => void;
  onToggleCompare: (venueId: string) => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}

const DESKTOP_QUERY = '(min-width: 1024px)';

function subscribeDesktop(onStoreChange: () => void): () => void {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener('change', onStoreChange);
  return () => media.removeEventListener('change', onStoreChange);
}

function getIsDesktop(): boolean {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getServerDesktop(): boolean {
  return true;
}

const AMENITY_META: Record<
  Amenity,
  { label: string; icon: ComponentType<{ className?: string; strokeWidth?: number }> }
> = {
  parking: { label: 'Parking', icon: Car },
  valet: { label: 'Valet service', icon: KeyRound },
  ac: { label: 'Air-conditioned', icon: Snowflake },
  catering: { label: 'In-house catering', icon: Utensils },
  decor: { label: 'Decor studio', icon: Sparkles },
  av: { label: 'AV & sound', icon: Volume2 },
  bar: { label: 'Bar service', icon: Wine },
  rooms: { label: 'Guest rooms', icon: BedDouble },
  'power-backup': { label: 'Power backup', icon: Zap },
  accessible: { label: 'Step-free access', icon: Accessibility },
};

export function VenueSheet({
  venue,
  compared,
  onClose,
  onToggleCompare,
  returnFocusRef,
}: VenueSheetProps) {
  const lenis = useLenis();
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getIsDesktop,
    getServerDesktop,
  );

  useEffect(() => {
    if (!lenis) {
      return;
    }

    if (venue) {
      lenis.stop();
    } else {
      lenis.start();
    }

    return () => {
      lenis.start();
    };
  }, [lenis, venue]);

  function handleEnquire() {
    if (!venue) {
      return;
    }

    const targetVenueId = venue.id;
    onClose();

    const url = new URL(window.location.href);
    url.searchParams.delete('venue');
    url.searchParams.set('enquire', targetVenueId);
    url.hash = 'enquire';
    window.history.replaceState(null, '', `${url.pathname}?${url.searchParams.toString()}#enquire`);
    window.dispatchEvent(
      new CustomEvent('venuevista:enquire', { detail: { venueId: targetVenueId } }),
    );

    requestAnimationFrame(() => {
      const target = document.getElementById('enquire');
      if (lenis && target) {
        lenis.scrollTo(target);
      } else {
        target?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  const uniqueCredits = venue
    ? Array.from(new Set(venue.images.map((image) => image.credit)))
    : [];

  return (
    <Sheet open={venue !== null} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side={isDesktop ? 'right' : 'bottom'}
        onCloseAutoFocus={(event) => {
          if (returnFocusRef.current) {
            event.preventDefault();
            returnFocusRef.current.focus();
          }
        }}
        className={
          isDesktop
            ? 'flex h-full w-full flex-col gap-0 overflow-hidden border-l border-line bg-paper p-0 text-ink sm:max-w-[560px]'
            : 'flex h-[90dvh] max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-t-2xl border-t border-line bg-paper p-0 text-ink'
        }
      >
        {venue ? (
          <>
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-5 pt-12 pb-8 md:px-7"
            >
              <VenueGallery
                key={venue.id}
                images={venue.images}
                venueName={venue.name}
              />

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">
                  {venue.venueType} · {venue.city}
                </p>

                <div className="mt-2 flex items-baseline justify-between gap-3">
                  <SheetTitle className="font-display text-3xl font-normal leading-[1.1] text-ink">
                    {venue.name}
                  </SheetTitle>

                  <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-ink [font-variant-numeric:lining-nums_tabular-nums]">
                    <Star
                      aria-hidden="true"
                      className="size-4 fill-brass text-brass"
                    />
                    {venue.rating.toFixed(1)}
                    <span className="text-xs text-ink-3">
                      ({venue.reviewCount})
                    </span>
                  </span>
                </div>

                <SheetDescription className="mt-1 text-sm text-ink-3">
                  {venue.area}, {venue.city}
                </SheetDescription>
              </div>

              <p className="mt-5 font-display text-lg font-normal text-ink">
                {venue.tagline}
              </p>
              <p className="mt-2 text-sm leading-[1.7] text-ink-2">
                {venue.description}
              </p>

              <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-line py-4">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                    Capacity
                  </dt>
                  <dd className="mt-1 font-display text-lg text-ink [font-variant-numeric:lining-nums_tabular-nums]">
                    {venue.capacity.min}–{venue.capacity.max}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                    Per plate
                  </dt>
                  <dd className="mt-1 font-display text-lg text-ink [font-variant-numeric:lining-nums_tabular-nums]">
                    {formatINR(venue.pricePerPlate)}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                    Rental fee
                  </dt>
                  <dd className="mt-1 font-display text-lg text-ink [font-variant-numeric:lining-nums_tabular-nums]">
                    {formatINR(venue.rentalFee)}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-3">
                  Highlights
                </h3>
                <ul className="mt-3 space-y-2">
                  {venue.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-2.5 text-sm text-ink"
                    >
                      <Check
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-4 shrink-0 text-brass-deep"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-line pt-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-3">
                  Amenities
                </h3>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {venue.amenities.map((amenity) => {
                    const meta = AMENITY_META[amenity];
                    const Icon = meta.icon;

                    return (
                      <li
                        key={amenity}
                        className="inline-flex items-center gap-2 text-xs text-ink-2"
                      >
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="size-4 shrink-0 text-forest"
                        />
                        <span>{meta.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <p className="mt-6 border-t border-line pt-4 text-xs text-ink-3">
                Photography by {uniqueCredits.join(' & ')} on Unsplash. Sample
                venue details and tariffs.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 border-t border-line bg-paper px-5 py-4 md:px-7">
              <Button
                type="button"
                variant="outline"
                onClick={() => onToggleCompare(venue.id)}
                className="min-h-11 rounded-full border-line-strong bg-transparent px-4 text-sm font-medium text-ink hover:bg-paper-2"
              >
                {compared ? (
                  <>
                    <Check aria-hidden="true" className="mr-1.5 size-4 text-forest" />
                    In compare
                  </>
                ) : (
                  <>
                    <Plus aria-hidden="true" className="mr-1.5 size-4" />
                    Add to compare
                  </>
                )}
              </Button>

              <Button
                type="button"
                onClick={handleEnquire}
                className="min-h-11 flex-1 rounded-full bg-forest px-5 text-sm font-medium text-paper hover:bg-forest-2"
              >
                Enquire about this venue
              </Button>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}