'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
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
      className="mt-10 rounded-2xl border border-paper/25 bg-paper/10 p-5 shadow-[0_24px_60px_-30px_rgb(0_0_0/0.6)] backdrop-blur-md md:p-6"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.85fr_auto] lg:items-end">
        <div className="flex flex-col gap-2">
          <Label
            htmlFor="hero-event-type"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-paper/80"
          >
            Event type
          </Label>
          <Select value={eventType} onValueChange={setEventType}>
            <SelectTrigger
              id="hero-event-type"
              className="h-11 w-full rounded-none border-0 border-b border-paper/50 bg-transparent! dark:bg-transparent! dark:hover:bg-transparent! data-[size=default]:h-11 px-0 text-base text-paper shadow-none focus-visible:border-paper focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper [&_svg]:text-paper/80 [&_[data-slot=select-value]]:text-paper"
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

        <div className="flex flex-col gap-2">
          <Label
            htmlFor="hero-city"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-paper/80"
          >
            City
          </Label>
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger
              id="hero-city"
              className="h-11 w-full rounded-none border-0 border-b border-paper/50 bg-transparent! dark:bg-transparent! dark:hover:bg-transparent! data-[size=default]:h-11 px-0 text-base text-paper shadow-none focus-visible:border-paper focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper [&_svg]:text-paper/80 [&_[data-slot=select-value]]:text-paper"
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

        <div className="flex flex-col gap-2">
          <Label
            htmlFor="hero-guests"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-paper/80"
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
            className="h-11 rounded-none border-0 border-b border-paper/50 bg-transparent! dark:bg-transparent! px-0 text-base text-paper placeholder:text-paper/60 focus-visible:border-paper focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
          />
        </div>

        <Button
          type="submit"
          className="min-h-11 w-full rounded-full bg-paper px-7 text-sm font-medium text-forest hover:bg-white md:col-span-2 lg:col-span-1 lg:w-auto"
        >
          Find venues
        </Button>
      </div>
    </motion.form>
  );
}

export function Hero() {
  const heroVenue = venues[0];
  const heroImage = heroVenue.images[0];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden bg-forest text-paper"
    >
      {/* Photo, with a slow zoom. bg-forest above keeps the text readable if it fails to load. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{ duration: 24, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
      >
        <Image
          src={heroImage.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(14_26_20/0.82),rgb(14_26_20/0.45)_55%,rgb(14_26_20/0.25)),linear-gradient(to_top,rgb(14_26_20/0.7),transparent_45%)]"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-12 pb-10 md:px-8 lg:px-12 lg:pt-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-light">
            Venue discovery, India
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-[clamp(3rem,7.7vw+1rem,7.15rem)] font-light leading-[0.95] tracking-[-0.02em] text-paper"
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

          <p className="mt-6 max-w-xl text-lg leading-[1.7] text-paper/85">
            An editorial catalogue of {venues.length} architectural venues across {CITIES.length} Indian cities—from lakeside palaces to sunlit rooftops, priced transparently per plate.
          </p>

          <HeroSearch />
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-8 md:px-8 lg:px-12">
        <dl className="grid grid-cols-1 gap-6 border-t border-paper/25 pt-6 sm:grid-cols-3 lg:grid-cols-[repeat(3,1fr)_auto] lg:items-end">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-paper/70">
              Curated catalogue
            </dt>
            <dd className="mt-1 font-display text-2xl font-normal text-paper [font-variant-numeric:lining-nums_tabular-nums]">
              {venues.length} venues
            </dd>
          </div>

          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-paper/70">
              Destinations
            </dt>
            <dd className="mt-1 font-display text-2xl font-normal text-paper [font-variant-numeric:lining-nums_tabular-nums]">
              {CITIES.length} cities
            </dd>
          </div>

          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-paper/70">
              Transparent rates
            </dt>
            <dd className="mt-1 font-display text-2xl font-normal text-paper">
              Prices shown per plate
            </dd>
          </div>

          <div className="sm:col-span-3 lg:col-span-1 lg:text-right">
            <dt className="sr-only">Photo</dt>
            <dd className="text-xs uppercase tracking-[0.16em] text-paper/70">
              Pictured: {heroVenue.name}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
