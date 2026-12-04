'use client';

import { useState } from 'react';
import { BudgetEstimator } from '@/components/sections/pricing/budget-estimator';
import { Packages } from '@/components/sections/pricing/packages';
import { venues } from '@/data/venues';
import type { PackageTierId } from '@/lib/pricing';

/** Holds the venue and tier shared by the package cards and the estimator. */
export function PricingPanel() {
  const [venueId, setVenueId] = useState<string>(venues[0].id);
  const [tierId, setTierId] = useState<PackageTierId>('signature');
  const venue = venues.find((item) => item.id === venueId) ?? venues[0];

  return (
    <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
      <div className="order-2 lg:order-1 lg:col-span-6">
        <Packages venue={venue} selectedTierId={tierId} onSelectTier={setTierId} />
      </div>
      <div className="order-1 lg:order-2 lg:col-span-6">
        <BudgetEstimator
          venueId={venueId}
          onVenueChange={setVenueId}
          tierId={tierId}
          onTierChange={setTierId}
        />
      </div>
    </div>
  );
}
