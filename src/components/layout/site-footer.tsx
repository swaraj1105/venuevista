import Link from 'next/link';

const FOOTER_LINKS = [
  { href: '#venues', label: 'Venues' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#enquiry', label: 'Enquire' },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper-2">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 md:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-xl tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >
            VenueVista
          </Link>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-ink-2 transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-line pt-6 text-sm text-ink-3">
          <p>
            VenueVista is a student assessment prototype. Venues, prices and reviews are fictional sample data.
          </p>
        </div>
      </div>
    </footer>
  );
}