import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <SiteHeader />

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-20 md:px-8 lg:px-12"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">
          01 — Foundation Ready
        </p>
        <div className="mt-4 h-px w-16 bg-brass" aria-hidden="true" />
        <h1 className="mt-6 max-w-3xl font-display text-[clamp(3rem,8vw+1rem,7.5rem)] font-light leading-[0.95] tracking-[-0.02em] text-ink">
          Curated spaces for gatherings worth remembering.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-[1.7] text-ink-2">
          VenueVista foundation is active with Fraunces display typography, Hanken Grotesk body copy, and strict security headers.
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}