import type { Venue } from '@/types/venue';

export type PackageTierId = 'intimate' | 'signature' | 'grand';

export interface PackageTier {
  readonly id: PackageTierId;
  readonly name: string;
  readonly multiplier: number;
  readonly upliftLabel: string;
  readonly capacityNote: string;
  readonly summary: string;
  readonly inclusions: readonly string[];
}

export interface PricingBreakdown {
  readonly venueId: string;
  readonly tierId: PackageTierId;
  readonly tierName: string;
  readonly multiplier: number;
  readonly guests: number;
  readonly perPlate: number;
  readonly subtotal: number;
  readonly rentalFee: number;
  readonly total: number;
}

export interface BudgetComparison {
  readonly targetBudget: number;
  readonly isWithinBudget: boolean;
  readonly difference: number;
  readonly progressRatio: number;
}

export const PACKAGE_TIERS: readonly PackageTier[] = [
  {
    id: 'intimate',
    name: 'Intimate',
    multiplier: 1.0,
    upliftLabel: 'Base rate',
    capacityNote: 'Suited for up to 100 guests',
    summary: 'Base per-plate dining with essential venue setup and coordination.',
    inclusions: [
      'Base multi-course menu per plate',
      'Standard seating, linen, and table service',
      'Dedicated on-site venue coordinator',
    ],
  },
  {
    id: 'signature',
    name: 'Signature',
    multiplier: 1.22,
    upliftLabel: '+22% indicative',
    capacityNote: 'Popular for mid-to-large celebrations',
    summary: 'Styled floral and lighting décor paired with live acoustic music.',
    inclusions: [
      'Everything in Intimate',
      'Styled floral centerpieces and warm ambient lighting',
      'Live acoustic ensemble or curated DJ set',
    ],
  },
  {
    id: 'grand',
    name: 'Grand',
    multiplier: 1.55,
    upliftLabel: '+55% indicative',
    capacityNote: 'Full-scale multi-event buyouts',
    summary: 'Full stage production, custom menu curation, and guest hospitality.',
    inclusions: [
      'Everything in Signature',
      'Full stage, sound, and architectural lighting production',
      'Dedicated guest concierge, welcome hampers, and valet desk',
    ],
  },
] as const;

export function getPackageTier(tierId: PackageTierId): PackageTier {
  return (
    PACKAGE_TIERS.find((tier) => tier.id === tierId) ?? PACKAGE_TIERS[0]
  );
}

export function clampGuests(
  guests: number,
  capacity: Venue['capacity'],
): number {
  const normalized = Number.isFinite(guests)
    ? Math.round(guests)
    : capacity.min;
  return Math.min(capacity.max, Math.max(capacity.min, normalized));
}

export function calculateVenueEstimate(
  venue: Pick<Venue, 'id' | 'pricePerPlate' | 'rentalFee' | 'capacity'>,
  guests: number,
  tierId: PackageTierId,
): PricingBreakdown {
  const tier = getPackageTier(tierId);
  const clampedGuests = clampGuests(guests, venue.capacity);
  const perPlate = Math.round(venue.pricePerPlate * tier.multiplier);
  const subtotal = clampedGuests * perPlate;
  const total = venue.rentalFee + subtotal;

  return {
    venueId: venue.id,
    tierId: tier.id,
    tierName: tier.name,
    multiplier: tier.multiplier,
    guests: clampedGuests,
    perPlate,
    subtotal,
    rentalFee: venue.rentalFee,
    total,
  };
}

export function evaluateTargetBudget(
  total: number,
  targetBudget: number | null,
): BudgetComparison | null {
  if (
    targetBudget === null ||
    !Number.isFinite(targetBudget) ||
    targetBudget <= 0
  ) {
    return null;
  }

  const isWithinBudget = total <= targetBudget;
  const difference = Math.abs(total - targetBudget);
  const progressRatio = Math.min(1, Math.max(0, total / targetBudget));

  return {
    targetBudget,
    isWithinBudget,
    difference,
    progressRatio,
  };
}