import { Suspense } from 'react';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { Categories } from '@/components/sections/categories';
import { Explorer } from '@/components/sections/explorer/explorer';
import { GridSkeleton } from '@/components/sections/explorer/grid-skeleton';
import { FeaturedVenues } from '@/components/sections/featured-venues';
import { Hero } from '@/components/sections/hero';
import { HowItWorks } from '@/components/sections/how-it-works';
import { Testimonials } from '@/components/sections/testimonials';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <SiteHeader />

      <main id="main-content" className="flex-1">
        <Hero />
        <Categories />
        <FeaturedVenues />
        <section
          id="explorer"
          aria-labelledby="explorer-heading"
          className="scroll-mt-24"
        >
          <Suspense fallback={<GridSkeleton />}>
            <Explorer />
          </Suspense>
        </section>
        <div id="compare" className="scroll-mt-24" />
        <div id="packages" className="scroll-mt-24" />
        <HowItWorks />
        <Testimonials />
        <div id="enquire" className="scroll-mt-24" />
      </main>

      <SiteFooter />
    </div>
  );
}