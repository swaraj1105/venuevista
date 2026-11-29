'use client';

import { ArrowUpRight } from 'lucide-react';
import { ArchImage } from '@/components/shared/arch-image';
import { Reveal } from '@/components/shared/reveal';
import { SectionHeading } from '@/components/shared/section-heading';
import { venues } from '@/data/venues';
import type { EventType } from '@/types/venue';

interface CategoryItem {
  type: EventType;
  number: string;
  label: string;
  descriptor: string;
  venueIndex: number;
}

const CATEGORY_ITEMS: readonly CategoryItem[] = [
  {
    type: 'wedding',
    number: '01',
    label: 'Weddings',
    descriptor: 'Palace courtyards, coastal lawns, and grand mandap halls.',
    venueIndex: 4,
  },
  {
    type: 'reception',
    number: '02',
    label: 'Receptions',
    descriptor: 'Pillarless ballrooms and lantern-lit banquet terraces.',
    venueIndex: 2,
  },
  {
    type: 'engagement',
    number: '03',
    label: 'Engagements',
    descriptor: 'Intimate havelis, garden gazebos, and sunset decks.',
    venueIndex: 6,
  },
  {
    type: 'corporate',
    number: '04',
    label: 'Corporate',
    descriptor: 'Daylight auditoriums, boardrooms, and executive offsites.',
    venueIndex: 1,
  },
  {
    type: 'birthday',
    number: '05',
    label: 'Birthdays',
    descriptor: 'Private rooftops, spice gardens, and milestone dining rooms.',
    venueIndex: 3,
  },
  {
    type: 'private-party',
    number: '06',
    label: 'Private parties',
    descriptor: 'Secluded villas, poolside lounges, and acoustic terraces.',
    venueIndex: 7,
  },
] as const;

export function Categories() {
  function handleSelectCategory(type: EventType) {
    const params = new URLSearchParams(window.location.search);
    params.set('event', type);
    const nextUrl = `${window.location.pathname}?${params.toString()}#explorer`;
    window.history.replaceState(null, '', nextUrl);
    window.dispatchEvent(new Event('venuevista:filter'));

    document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="mx-auto w-full max-w-7xl px-5 py-[var(--section-y)] md:px-8 lg:px-12"
    >
      <SectionHeading
        number="02"
        eyebrow="Event categories"
        title="Gathered by occasion."
        description="Select a gathering format to filter the catalogue and jump straight into matching spaces."
        headingId="categories-heading"
      />

      <ul className="mt-12 divide-y divide-line border-y border-line">
        {CATEGORY_ITEMS.map((item, index) => {
          const count = venues.filter((venue) =>
            venue.eventTypes.some((eventType) => eventType === item.type),
          ).length;
          const previewImage = venues[item.venueIndex].images[0];

          return (
            <li key={item.type}>
              <Reveal index={index} y={14}>
                <button
                  type="button"
                  onClick={() => handleSelectCategory(item.type)}
                  className="group flex min-h-20 w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-transform duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest [@media(hover:hover)]:hover:translate-x-2"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-4 md:gap-8">
                    <span className="w-7 shrink-0 font-display text-base text-brass-deep [font-variant-numeric:lining-nums_tabular-nums]">
                      {item.number}
                    </span>

                    <div className="h-16 w-12 shrink-0 md:hidden">
                      <ArchImage
                        src={previewImage.src}
                        alt={previewImage.alt}
                        aspectClassName="h-16 w-12"
                        sizes="48px"
                      />
                    </div>

                    <div className="min-w-0 flex-1 lg:grid lg:grid-cols-12 lg:items-baseline lg:gap-6">
                      <span className="block font-display text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.1] tracking-[-0.01em] text-ink transition-colors duration-150 [@media(hover:hover)]:group-hover:text-forest lg:col-span-5">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-sm leading-[1.5] text-ink-2 lg:col-span-7 lg:mt-0">
                        {item.descriptor}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-4 md:gap-6">
                    <div
                      aria-hidden="true"
                      className="hidden h-20 w-14 translate-x-2 opacity-0 transition-all duration-150 ease-out group-focus-visible:translate-x-0 group-focus-visible:opacity-100 lg:block [@media(hover:hover)]:group-hover:translate-x-0 [@media(hover:hover)]:group-hover:opacity-100"
                    >
                      <ArchImage
                        src={previewImage.src}
                        alt=""
                        aspectClassName="h-20 w-14"
                        sizes="56px"
                      />
                    </div>

                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3 [font-variant-numeric:lining-nums_tabular-nums]">
                      {count} {count === 1 ? 'venue' : 'venues'}
                    </span>

                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-5 text-forest transition-transform duration-150 ease-out [@media(hover:hover)]:group-hover:translate-x-1.5"
                    />
                  </div>
                </button>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}