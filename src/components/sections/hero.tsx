'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { ArchImage } from '@/components/shared/arch-image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { venues } from '@/data/venues';
import { STAGGER, dur, ease } from '@/lib/motion';
import { CITIES, EVENT_TYPES, type EventType } from '@/types/venue';

const HEADLINE_WORDS = ['Rooms', 'worth', 'remembering.'] as const;

const EVENT_LABELS: Record<EventType, string> = {
  wedding: 'Weddings',
  reception: 'Receptions',
  engagement: 'Engagements',
  corporate: 'Corporate',
  birthday: 'Birthdays',
  'private-party': 'Private parties',
};

function HeroSearch() {
  const [eventType, setEventType] = useState<string>('all');
  const [city, setCity] = useState<string>('all');
  const [guests, setGuests] = useState<string>('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const params = new URLSearchParams(window.location.search);
    if (eventType && eventType !== 'all') {
      params.set('event', eventType);
    } else {
      params.delete('event');
    }

    if (city && city !== 'all') {
      params.set('city', city);
    } else {
      params.delete('city');
    }

    const parsedGuests = Number.parseInt(guests, 10);
    if (!Number.isNaN(parsedGuests) && parsedGuests >= 10) {
      params.set('guests', String(Math.min(parsedGuests, 1000)));
    } else {
      params.delete('guests');
    }

    const query = params.toString();
    const nextUrl = query ? `${window.location.pathname}?${query}#explorer` : `${window.location.pathname}#explorer`;
    window.history.replaceState(null, '', nextUrl);
    window.dispatchEvent(new Event('venuevista:filter'));

    document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      aria-label="Search venues"
      initial={{ opacity: 1, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: dur.enter, delay: 0.18, ease: ease.out }}
      className="mt-10 border-t border-line pt-6"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.85fr_auto] lg:items-end">
        <div className="space-y-2">
          <Label
            htmlFor="hero-event-type"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-3"
          >
            Event type
          </Label>
          <Select value={eventType} onValueChange={setEventType}>
            <SelectTrigger
              id="hero-event-type"
              className="h-11 w-full rounded-none border-0 border-b border-input bg-transparent! dark:bg-transparent! dark:hover:bg-transparent! data-[size=default]:h-11 px-0 text-base text-ink shadow-none focus-visible:border-forest focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              <SelectValue placeholder="Any event" />
            </SelectTrigger>
            <SelectContent className="border-line bg-paper text-ink">
              <SelectItem value="all">Any event</SelectItem>
              {EVENT_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {EVENT_LABELS[type]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="hero-city"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-3"
          >
            City
          </Label>
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger
              id="hero-city"
              className="h-11 w-full rounded-none border-0 border-b border-input bg-transparent! dark:bg-transparent! dark:hover:bg-transparent! data-[size=default]:h-11 px-0 text-base text-ink shadow-none focus-visible:border-forest focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              <SelectValue placeholder="All cities" />
            </SelectTrigger>
            <SelectContent className="border-line bg-paper text-ink">
              <SelectItem value="all">All cities</SelectItem>
              {CITIES.map((cityName) => (
                <SelectItem key={cityName} value={cityName}>
                  {cityName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="hero-guests"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-3"
          >
            Guests
          </Label>
          <Input
            id="hero-guests"
            type="number"
            inputMode="numeric"
            min={10}
            max={1000}
            placeholder="e.g. 150"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="h-11 rounded-none border-0 border-b border-input bg-transparent! dark:bg-transparent! px-0 text-base text-ink placeholder:text-ink-3 focus-visible:border-forest focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          />
        </div>

        <Button
          type="submit"
          className="min-h-11 w-full rounded-full bg-forest px-7 text-sm font-medium text-paper hover:bg-forest-2 md:col-span-2 lg:col-span-1 lg:w-auto"
        >
          Find venues
        </Button>
      </div>
    </motion.form>
  );
}

export function Hero() {
  const primaryVenue = venues[0];
  const secondaryVenue = venues[4];

  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-7xl px-5 pt-8 pb-16 md:px-8 md:pt-12 md:pb-24 lg:px-12 lg:pt-16"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="relative z-10 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">
            Venue discovery, India
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-[clamp(3rem,7.7vw+1rem,7.15rem)] font-light leading-[0.95] tracking-[-0.02em] text-ink"
          >
            {HEADLINE_WORDS.map((word, index) => (
              <span
                key={word}
                className="mr-[0.22em] inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom last:mr-0"
              >
                <motion.span
                  className="inline-block"
                  initial={{ y: 12 }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: dur.enter,
                    delay: index * STAGGER,
                    ease: ease.out,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-[1.7] text-ink-2">
            An editorial catalogue of {venues.length} architectural venues across {CITIES.length} Indian cities—from lakeside palaces to sunlit rooftops, priced transparently per plate.
          </p>

          <HeroSearch />
        </div>

        <div className="lg:col-span-5">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:relative lg:block">
            <motion.div
              initial={{ clipPath: 'inset(8% 0% 0% 0%)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
              transition={{ duration: dur.hero, ease: ease.out }}
            >
              <ArchImage
                src={primaryVenue.images[0].src}
                alt={primaryVenue.images[0].alt}
                priority
                aspectClassName="aspect-[4/5] lg:aspect-[3/4]"
                sizes="(max-width: 767px) 92vw, (max-width: 1023px) 44vw, 38vw"
              />
            </motion.div>

            <motion.div
              initial={{ clipPath: 'inset(10% 0% 0% 0%)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
              transition={{ duration: dur.hero, delay: 0.12, ease: ease.out }}
              className="hidden md:block lg:absolute lg:-bottom-8 lg:-left-10 lg:w-44 lg:border-4 lg:border-paper xl:w-52"
            >
              <ArchImage
                src={secondaryVenue.images[0].src}
                alt={secondaryVenue.images[0].alt}
                aspectClassName="aspect-[4/5]"
                sizes="(max-width: 1023px) 44vw, 208px"
              />
            </motion.div>
          </div>
        </div>
      </div>

      <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-3 lg:mt-20">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-3">
            Curated catalogue
          </dt>
          <dd className="mt-1 font-display text-2xl font-normal text-ink [font-variant-numeric:lining-nums_tabular-nums]">
            {venues.length} venues
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-3">
            Destinations
          </dt>
          <dd className="mt-1 font-display text-2xl font-normal text-ink [font-variant-numeric:lining-nums_tabular-nums]">
            {CITIES.length} cities
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-3">
            Transparent rates
          </dt>
          <dd className="mt-1 font-display text-2xl font-normal text-ink">
            Prices shown per plate
          </dd>
        </div>
      </dl>
    </section>
  );
}