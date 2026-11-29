import { EnquiryForm } from '@/components/sections/enquiry/enquiry-form';
import { SectionHeading } from '@/components/shared/section-heading';

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Calendar & room hold check',
    detail:
      'Our venue desk confirms date availability and indoor-outdoor space options within one business day.',
  },
  {
    step: '02',
    title: 'Tailored dining & rental quote',
    detail:
      'Receive an itemised proposal aligned with your guest count, catering tier, and ceremony schedule.',
  },
  {
    step: '03',
    title: 'Private site walkthrough',
    detail:
      'Schedule an on-property or virtual walkthrough directly with the venue hospitality team.',
  },
] as const;

export function EnquirySection() {
  return (
    <section
      id="enquire"
      aria-labelledby="enquire-heading"
      className="scroll-mt-24 border-t border-line"
    >
      <div className="bg-forest py-16 text-paper sm:py-20">
        <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            number="08"
            eyebrow="Direct venue desk"
            title="Tell us the date. We'll find the room."
            description="Share your preferred property, date, and guest count. Your brief goes straight to our venue coordinators with an instant tracking reference."
            headingId="enquire-heading"
            tone="forest"
          />
        </div>
      </div>

      <div className="bg-paper-2 py-[var(--section-y)] text-ink">
        <div className="mx-auto max-w-[var(--container)] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            <aside className="space-y-8 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">
                  What happens next
                </p>
                <ol className="mt-5 divide-y divide-line border-y border-line">
                  {NEXT_STEPS.map((item) => (
                    <li key={item.step} className="py-5">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-semibold text-brass-deep">
                          {item.step}
                        </span>
                        <h3 className="font-display text-xl font-normal text-ink">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2 pl-7 text-sm leading-relaxed text-ink-2">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="border-l border-line-strong pl-4 text-xs leading-relaxed text-ink-3">
                All venues, capacities, and indicative prices displayed on VenueVista are
                fictional sample data created for portfolio demonstration.
              </p>
            </aside>

            <div className="lg:col-span-7">
              <EnquiryForm />

              <p className="mt-8 border-t border-line pt-5 text-xs leading-relaxed text-ink-3">
                We store your name, email, phone and event details only to handle this
                enquiry, plus a one-way hash of your IP to prevent abuse. This is a demo
                project and nothing is sold or shared.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}