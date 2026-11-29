import Link from 'next/link';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <SiteHeader />

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-start justify-center px-5 py-20 md:px-8 lg:px-12"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">
          404 — Page Not Found
        </p>
        <div className="mt-4 h-px w-16 bg-brass" aria-hidden="true" />
        <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.25rem,5vw,4.5rem)] font-light leading-[1.02] tracking-[-0.015em] text-ink">
          This courtyard leads nowhere.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-[1.65] text-ink-2">
          The page you requested does not exist or may have moved. Return to the main collection to explore curated venues.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-forest px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-forest-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          Back to VenueVista
        </Link>
      </main>

      <SiteFooter />
    </div>
  );
}