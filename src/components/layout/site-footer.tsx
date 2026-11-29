import Link from 'next/link';

const EXPLORE_LINKS = [
  { href: '#venues', label: 'Featured venues' },
  { href: '#explorer', label: 'Venue explorer' },
  { href: '#compare', label: 'Compare spaces' },
  { href: '#packages', label: 'Packages & estimator' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#enquire', label: 'Send an enquiry' },
] as const;

const EVENT_TYPE_LINKS = [
  { href: '#categories', label: 'Weddings' },
  { href: '#categories', label: 'Receptions' },
  { href: '#categories', label: 'Engagements' },
  { href: '#categories', label: 'Corporate' },
  { href: '#categories', label: 'Birthdays' },
  { href: '#categories', label: 'Private parties' },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper-2">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center font-display text-2xl tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              Venue<span className="italic">Vista</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-[1.65] text-ink-2">
              An editorial venue catalogue for Indian celebrations and gatherings, priced transparently per plate.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">
              Explore
            </h2>
            <ul className="mt-3 flex flex-col">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-ink-2 transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">
              Event types
            </h2>
            <ul className="mt-3 flex flex-col">
              {EVENT_TYPE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-ink-2 transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">
              Notice
            </h2>
            <p className="mt-4 text-sm leading-[1.65] text-ink-2">
              VenueVista is a student assessment prototype. Venues, prices and reviews are fictional sample data.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs text-ink-3">
          <p>© 2026 VenueVista. All sample data fictional.</p>
          <a
            href="#venues"
            className="inline-flex min-h-11 items-center text-ink-2 underline-offset-4 transition-colors hover:text-forest hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >
            Photography via Unsplash · Credits in venue dossiers
          </a>
        </div>
      </div>

      <div aria-hidden="true" className="overflow-hidden border-t border-line pt-4 select-none">
        <p className="-mb-[0.22em] text-center font-display text-[clamp(4.5rem,17vw,14rem)] font-light leading-[0.82] tracking-[-0.03em] text-ink/[0.07]">
          Venue<span className="italic">Vista</span>
        </p>
      </div>
    </footer>
  );
}