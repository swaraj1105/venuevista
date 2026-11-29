import { ChevronDown } from 'lucide-react';
import { PACKAGE_TIERS } from '@/lib/pricing';

function PackageRows() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {PACKAGE_TIERS.map((tier) => (
        <article key={tier.id} className="py-6 first:pt-5 last:pb-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl font-normal text-ink">
              {tier.name}
            </h3>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brass-deep">
              {tier.upliftLabel}
            </span>
          </div>

          <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-ink-3">
            {tier.capacityNote}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-ink-2">
            {tier.summary}
          </p>

          <ul className="mt-3 space-y-1.5 text-sm text-ink-2">
            {tier.inclusions.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1 shrink-0 rounded-full bg-brass"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function Packages() {
  return (
    <div>
      <p className="mb-4 text-xs uppercase tracking-[0.14em] text-ink-3">
        Indicative package tiers — fictional sample uplifts for planning
      </p>

      <div className="hidden lg:block">
        <PackageRows />
      </div>

      <details className="group border-y border-line lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest [&::-webkit-details-marker]:hidden">
          <span>Compare Intimate, Signature &amp; Grand package tiers</span>
          <ChevronDown
            className="size-4 shrink-0 text-ink-3 transition-transform duration-200 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="pb-2">
          <PackageRows />
        </div>
      </details>
    </div>
  );
}