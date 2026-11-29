'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react';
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
import { Slider } from '@/components/ui/slider';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { venues } from '@/data/venues';
import { useEnquiryIntent } from '@/hooks/use-enquiry-intent';
import { formatINR } from '@/lib/format';
import { dur, ease } from '@/lib/motion';
import {
  PACKAGE_TIERS,
  calculateVenueEstimate,
  clampGuests,
  evaluateTargetBudget,
  type PackageTierId,
} from '@/lib/pricing';

const INITIAL_VENUE = venues[0];
const INITIAL_GUESTS = clampGuests(150, INITIAL_VENUE.capacity);

export function BudgetEstimator() {
  const { selectVenueForEnquiry } = useEnquiryIntent();
  const shouldReduceMotion = useReducedMotion();
  const guestSliderRef = useRef<HTMLDivElement>(null);

  const [selectedVenueId, setSelectedVenueId] = useState<string>(
    INITIAL_VENUE.id,
  );
  const [guests, setGuests] = useState<number>(INITIAL_GUESTS);
  const [guestInput, setGuestInput] = useState<string>(String(INITIAL_GUESTS));
  const [tierId, setTierId] = useState<PackageTierId>('signature');
  const [targetBudgetInput, setTargetBudgetInput] = useState<string>('');

  useEffect(() => {
    guestSliderRef.current
      ?.querySelector('[role="slider"]')
      ?.setAttribute('aria-label', 'Estimator guest count');
  }, []);

  const selectedVenue = useMemo(
    () =>
      venues.find((venue) => venue.id === selectedVenueId) ?? INITIAL_VENUE,
    [selectedVenueId],
  );

  const breakdown = useMemo(
    () => calculateVenueEstimate(selectedVenue, guests, tierId),
    [selectedVenue, guests, tierId],
  );

  const parsedTargetBudget = useMemo(() => {
    const trimmed = targetBudgetInput.trim();
    if (!trimmed) {
      return null;
    }
    const numeric = Number(trimmed);
    return Number.isFinite(numeric) && numeric > 0 ? numeric : null;
  }, [targetBudgetInput]);

  const budgetComparison = useMemo(
    () => evaluateTargetBudget(breakdown.total, parsedTargetBudget),
    [breakdown.total, parsedTargetBudget],
  );

  const motionTotal = useMotionValue(breakdown.total);
  const [animatedTotal, setAnimatedTotal] = useState<number>(breakdown.total);

  useEffect(() => {
    if (shouldReduceMotion) {
      motionTotal.set(breakdown.total);
      return;
    }

    const controls = animate(motionTotal, breakdown.total, {
      duration: dur.base,
      ease: ease.out,
      onUpdate: (latest) => {
        setAnimatedTotal(Math.round(latest));
      },
    });

    return () => {
      controls.stop();
    };
  }, [breakdown.total, motionTotal, shouldReduceMotion]);

  const displayedTotal = shouldReduceMotion ? breakdown.total : animatedTotal;

  function handleVenueChange(nextVenueId: string) {
    const nextVenue =
      venues.find((venue) => venue.id === nextVenueId) ?? INITIAL_VENUE;
    const clamped = clampGuests(guests, nextVenue.capacity);
    setSelectedVenueId(nextVenue.id);
    setGuests(clamped);
    setGuestInput(String(clamped));
  }

  function handleSliderChange(values: number[]) {
    const nextValue = values[0];
    if (typeof nextValue !== 'number') {
      return;
    }
    const clamped = clampGuests(nextValue, selectedVenue.capacity);
    setGuests(clamped);
    setGuestInput(String(clamped));
  }

  function handleGuestInputChange(raw: string) {
    setGuestInput(raw);
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && raw.trim() !== '') {
      setGuests(clampGuests(parsed, selectedVenue.capacity));
    }
  }

  function handleGuestInputBlur() {
    const parsed = Number(guestInput);
    const clamped = clampGuests(
      guestInput.trim() === '' ? selectedVenue.capacity.min : parsed,
      selectedVenue.capacity,
    );
    setGuests(clamped);
    setGuestInput(String(clamped));
  }

  function handleTierChange(nextValue: string) {
    if (
      nextValue === 'intimate' ||
      nextValue === 'signature' ||
      nextValue === 'grand'
    ) {
      setTierId(nextValue);
    }
  }

  return (
    <div className="border border-line bg-paper-2 p-6 sm:p-8">
      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="estimator-venue" className="text-ink">
            Venue
          </Label>
          <Select value={selectedVenue.id} onValueChange={handleVenueChange}>
            <SelectTrigger
              id="estimator-venue"
              className="h-10 w-full border-line-strong bg-paper text-ink"
            >
              <SelectValue placeholder="Choose a venue" />
            </SelectTrigger>
            <SelectContent position="popper">
              {venues.map((venue) => (
                <SelectItem key={venue.id} value={venue.id}>
                  {venue.name} — {venue.city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="estimator-guests" className="text-ink">
              Guests ({selectedVenue.capacity.min}–{selectedVenue.capacity.max})
            </Label>
            <Input
              id="estimator-guests"
              type="number"
              inputMode="numeric"
              min={selectedVenue.capacity.min}
              max={selectedVenue.capacity.max}
              value={guestInput}
              onChange={(event) => handleGuestInputChange(event.target.value)}
              onBlur={handleGuestInputBlur}
              className="h-9 w-24 border-line-strong bg-paper text-right text-ink"
            />
          </div>

          <div ref={guestSliderRef}>
            <Slider
              aria-label="Guest count"
              min={selectedVenue.capacity.min}
              max={selectedVenue.capacity.max}
              step={5}
              value={[guests]}
              onValueChange={handleSliderChange}
            />
          </div>
        </div>

        <div className="space-y-2">
          <span
            id="estimator-package-label"
            className="block text-sm font-medium text-ink"
          >
            Package tier
          </span>
          <ToggleGroup
            type="single"
            value={tierId}
            onValueChange={handleTierChange}
            aria-labelledby="estimator-package-label"
            className="grid w-full grid-cols-3 gap-2"
          >
            {PACKAGE_TIERS.map((tier) => (
              <ToggleGroupItem
                key={tier.id}
                value={tier.id}
                className="h-10 w-full border border-line-strong bg-paper text-xs font-medium text-ink hover:bg-paper/80 data-[state=on]:border-forest data-[state=on]:bg-forest data-[state=on]:text-paper"
              >
                {tier.name}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div className="space-y-2">
          <Label htmlFor="estimator-budget" className="text-ink">
            Target budget in INR (optional)
          </Label>
          <Input
            id="estimator-budget"
            type="number"
            inputMode="numeric"
            min={0}
            step={10000}
            placeholder="e.g. 900000"
            value={targetBudgetInput}
            onChange={(event) => setTargetBudgetInput(event.target.value)}
            className="h-10 border-line-strong bg-paper text-ink placeholder:text-ink-3"
          />
        </div>
      </div>

      <div className="mt-8 border-t border-line pt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
          Estimated total
        </p>
        <p
          aria-live="polite"
          className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-none tracking-tight text-ink"
        >
          {formatINR(displayedTotal)}
        </p>

        <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-ink-2">
              Per-plate rate ({breakdown.tierName})
            </dt>
            <dd className="font-medium text-ink">
              {formatINR(breakdown.perPlate)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-ink-2">
              Dining subtotal ({breakdown.guests} guests)
            </dt>
            <dd className="font-medium text-ink">
              {formatINR(breakdown.subtotal)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-ink-2">Venue rental fee</dt>
            <dd className="font-medium text-ink">
              {formatINR(breakdown.rentalFee)}
            </dd>
          </div>
        </dl>

        {budgetComparison ? (
          <div role="status" aria-live="polite" className="mt-5 space-y-2">
            <p
              className={`text-sm font-medium ${
                budgetComparison.isWithinBudget ? 'text-success' : 'text-error'
              }`}
            >
              {budgetComparison.isWithinBudget
                ? 'Within your budget'
                : `Over by ${formatINR(budgetComparison.difference)}`}
            </p>
            <div className="h-1 w-full overflow-hidden rounded-full bg-line">
              <motion.div
                className={`h-full w-full origin-left ${
                  budgetComparison.isWithinBudget ? 'bg-success' : 'bg-error'
                }`}
                initial={false}
                animate={{ scaleX: budgetComparison.progressRatio }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: dur.base, ease: ease.out }
                }
              />
            </div>
          </div>
        ) : null}

        <p className="mt-5 text-xs text-ink-3">
          Indicative. Taxes and add-ons extra.
        </p>

        <Button
          type="button"
          onClick={() =>
            selectVenueForEnquiry(selectedVenue.id, {
              guests: breakdown.guests,
            })
          }
          className="mt-5 h-11 w-full bg-forest text-paper hover:bg-forest-2"
        >
          Enquire with these numbers
        </Button>
      </div>
    </div>
  );
}