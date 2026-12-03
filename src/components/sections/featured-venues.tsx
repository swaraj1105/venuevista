'use client';

import { useState, type ComponentType } from 'react';
import {
  Accessibility,
  BedDouble,
  Car,
  Check,
  KeyRound,
  Snowflake,
  Sparkles,
  Utensils,
  Volume2,
  Wine,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ArchImage } from '@/components/shared/arch-image';
import { SectionHeading } from '@/components/shared/section-heading';
import { Button } from '@/components/ui/button';
import { venues } from '@/data/venues';
import { formatINR } from '@/lib/format';
import { ease, spring } from '@/lib/motion';
import type { Amenity } from '@/types/venue';

const FEATURED_VENUES = venues.filter((venue) => venue.featured).slice(0, 4);

const AMENITY_META: Record<
  Amenity,
  { label: string; icon: ComponentType<{ className?: string; strokeWidth?: number }> }
> = {
  parking: { label: 'Parking', icon: Car },
  valet: { label: 'Valet', icon: KeyRound },
  ac: { label: 'Air-conditioned', icon: Snowflake },
  catering: { label: 'Catering', icon: Utensils },
  decor: { label: 'Decor studio', icon: Sparkles },
  av: { label: 'AV & sound', icon: Volume2 },
  bar: { label: 'Bar service', icon: Wine },
  rooms: { label: 'Guest rooms', icon: BedDouble },
  'power-backup': { label: 'Power backup', icon: Zap },
  accessible: { label: 'Step-free', icon: Accessibility },
};

export function FeaturedVenues() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeVenue = FEATURED_VENUES[activeIndex] ?? FEATURED_VENUES[0];

  function handleNavigateSection(sectionId: 'explorer' | 'enquire', venueId: string) {
    const params = new URLSearchParams(window.location.search);
    params.set(sectionId === 'explorer' ? 'venue' : 'enquire', venueId);
    const nextUrl = `${window.location.pathname}?${params.toString()}#${sectionId}`;
    window.history.replaceState(null, '', nextUrl);
    window.dispatchEvent(new CustomEvent(`venuevista:${sectionId}`, { detail: { venueId } }));

    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      id="venues"
      aria-labelledby="featured-venues-heading"
      className="border-y border-line bg-paper-2/60"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-[var(--section-y)] md:px-8 lg:px-12">
        <SectionHeading
          number="03"
          eyebrow="Featured venues"
          title="Four venues to start with."
          description="A lakeside palace, a sea-view banquet hall, a heritage haveli and a beach resort. Read the highlights here or open the full details."
          headingId="featured-venues-heading"
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div
              role="tablist"
              aria-label="Featured venues"
              className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:divide-y lg:divide-line lg:overflow-visible lg:border-y lg:border-line lg:pb-0"
            >
              {FEATURED_VENUES.map((venue, index) => {
                const isActive = index === activeIndex;
                const numeral = String(index + 1).padStart(2, '0');

                return (
                  <button
                    key={venue.id}
                    type="button"
                    role="tab"
                    id={`featured-tab-${venue.id}`}
                    aria-selected={isActive}
                    aria-controls={`featured-panel-${venue.id}`}
                    onClick={() => setActiveIndex(index)}
                    className={`relative flex min-h-11 shrink-0 snap-start cursor-pointer items-baseline gap-3 rounded-full border px-4 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest lg:w-full lg:flex-col lg:gap-1 lg:rounded-none lg:border-0 lg:px-0 lg:py-6 ${
                      isActive
                        ? 'border-forest bg-forest text-paper lg:bg-transparent lg:text-forest'
                        : 'border-line bg-paper text-ink-2 hover:text-ink lg:bg-transparent'
                    }`}
                  >
                    <span
                      className={`font-display text-sm [font-variant-numeric:lining-nums_tabular-nums] ${
                        isActive ? 'text-brass-light lg:text-brass-deep' : 'text-brass-deep'
                      }`}
                    >
                      {numeral}
                    </span>
                    <span className="font-display text-base font-normal tracking-[-0.01em] lg:text-[clamp(1.75rem,3vw,2.75rem)] lg:leading-[1.1]">
                      {venue.name}
                    </span>
                    <span className="hidden text-xs uppercase tracking-[0.14em] text-ink-3 lg:block">
                      {venue.city} · {venue.venueType}
                    </span>

                    {isActive ? (
                      <motion.span
                        layoutId="featured-venue-underline"
                        transition={spring}
                        aria-hidden="true"
                        className="hidden lg:block lg:h-0.5 lg:w-20 lg:bg-brass"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            id={`featured-panel-${activeVenue.id}`}
            aria-labelledby={`featured-tab-${activeVenue.id}`}
            className="lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVenue.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: ease.inOut }}
              >
                <ArchImage
                  src={activeVenue.images[0].src}
                  alt={activeVenue.images[0].alt}
                  aspectClassName="aspect-[4/5] md:aspect-[16/11] lg:aspect-[4/3]"
                  sizes="(max-width: 1023px) 92vw, 52vw"
                />

                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <h3 className="font-display text-2xl font-medium leading-[1.25] text-ink">
                      {activeVenue.name}
                    </h3>
                    <p className="mt-1 text-sm text-ink-3">
                      {activeVenue.area}, {activeVenue.city} · {activeVenue.capacity.min}–
                      {activeVenue.capacity.max} guests
                    </p>
                  </div>

                  <p className="font-display text-2xl font-normal text-ink [font-variant-numeric:lining-nums_tabular-nums]">
                    {formatINR(activeVenue.pricePerPlate)}
                    <span className="font-sans text-sm text-ink-3"> / plate</span>
                  </p>
                </div>

                <p className="mt-5 text-lg leading-[1.7] text-ink-2">{activeVenue.tagline}</p>

                <ul className="mt-5 space-y-2">
                  {activeVenue.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2.5 text-sm text-ink">
                      <Check
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="size-4 shrink-0 text-brass-deep"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5">
                  {activeVenue.amenities.slice(0, 6).map((amenity) => {
                    const meta = AMENITY_META[amenity];
                    const Icon = meta.icon;

                    return (
                      <li
                        key={amenity}
                        className="inline-flex items-center gap-2 text-xs text-ink-2"
                      >
                        <Icon aria-hidden="true" strokeWidth={1.5} className="size-4 text-forest" />
                        <span>{meta.label}</span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleNavigateSection('explorer', activeVenue.id)}
                    className="min-h-11 rounded-full border-line-strong bg-transparent px-6 text-sm font-medium text-ink hover:bg-paper hover:text-forest"
                  >
                    View details
                  </Button>
                  <Button
                    type="button"
                    onClick={() => handleNavigateSection('enquire', activeVenue.id)}
                    className="min-h-11 rounded-full bg-forest px-6 text-sm font-medium text-paper hover:bg-forest-2"
                  >
                    Enquire
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}