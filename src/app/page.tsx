import { Suspense } from 'react';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { Categories } from '@/components/sections/categories';
import { CompareBar } from '@/components/sections/compare/compare-bar';
import { CompareTable } from '@/components/sections/compare/compare-table';
import { EnquirySection } from '@/components/sections/enquiry/enquiry-section';
import { Explorer } from '@/components/sections/explorer/explorer';
import { GridSkeleton } from '@/components/sections/explorer/grid-skeleton';
import { FeaturedVenues } from '@/components/sections/featured-venues';
import { Hero } from '@/components/sections/hero';
import { HowItWorks } from '@/components/sections/how-it-works';
import { BudgetEstimator } from '@/components/sections/pricing/budget-estimator';
import { Packages } from '@/components/sections/pricing/packages';
import { Testimonials } from '@/components/sections/testimonials';
import { SectionHeading } from '@/components/shared/section-heading';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <SiteHeader />

      <main id="main-content" className="flex-1">
        <Hero />
        <Categories />

        <section id="featured" className="scroll-mt-24">
          <FeaturedVenues />
        </section>

        <section
          id="explorer"
          aria-labelledby="explorer-heading"
          className="scroll-mt-24"
        >
          <Suspense fallback={<GridSkeleton />}>
            <Explorer />
          </Suspense>
        </section>

        <CompareTable />

        <section
          id="packages"
          aria-labelledby="packages-heading"
          className="scroll-mt-24 border-t border-line py-[var(--section-y)]"
        >
          <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6 lg:px-8">
            <SectionHeading
              number="05"
              eyebrow="Pricing & packages"
              title="Packages & budget estimator"
              description="Model per-plate dining tiers and venue rental fees against your guest count before sending an enquiry."
              headingId="packages-heading"
            />

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <Packages />
              </div>
              <div className="order-1 lg:order-2 lg:col-span-6">
                <BudgetEstimator />
              </div>
            </div>
          </div>
        </section>

        <HowItWorks />
        <Testimonials />

        <section id="enquiry" className="scroll-mt-24">
          <EnquirySection />
        </section>
      </main>

      <CompareBar />
      <SiteFooter />
    </div>
  );
}