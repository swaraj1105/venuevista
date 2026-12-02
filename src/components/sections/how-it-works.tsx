'use client';

import { useRef } from 'react';
import { motion, useScroll } from 'motion/react';
import { Reveal } from '@/components/shared/reveal';
import { SectionHeading } from '@/components/shared/section-heading';

interface StepItem {
  number: string;
  title: string;
  lineOne: string;
  lineTwo: string;
}

const STEPS: readonly StepItem[] = [
  {
    number: '01',
    title: 'Explore and filter',
    lineOne:
      'Narrow 15 vetted spaces by celebration format, city, guest count, and per-plate ceiling.',
    lineTwo:
      'Inspect capacities, layouts, and verified photography in a single calm view.',
  },
  {
    number: '02',
    title: 'Compare and estimate',
    lineOne:
      'Place up to three shortlisted rooms side by side to weigh amenities and rental fees.',
    lineTwo:
      'Model Intimate, Signature, or Grand catering tiers against your target budget.',
  },
  {
    number: '03',
    title: 'Send one enquiry',
    lineOne:
      'Submit your preferred date, guest count, and venue selection through one concise brief.',
    lineTwo:
      'Receive an instant booking reference while our venue desk confirms availability.',
  },
] as const;

export function HowItWorks() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative isolate overflow-hidden bg-forest text-paper"
    >
      {/* Faint arch outline, echoing the arch used on the photos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-16 -z-10 hidden h-[20rem] w-[16rem] rounded-t-full border border-paper/10 lg:block"
      />
      <div className="mx-auto w-full max-w-7xl px-5 py-[var(--section-y)] md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <SectionHeading
              number="07"
              eyebrow="How it works"
              title="Three quiet steps."
              description="Designed to replace endless broker calls with transparent figures and a single enquiry."
              headingId="how-it-works-heading"
              tone="forest"
            />
          </div>

          <div
            ref={timelineRef}
            className="relative pl-6 md:pl-10 lg:col-span-8 lg:pl-12"
          >
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-0 w-px bg-paper/20"
            >
              <motion.div
                style={{ scaleY: scrollYProgress }}
                className="h-full w-full origin-top bg-brass-light"
              />
            </div>

            <ol className="divide-y divide-paper/20 border-y border-paper/20">
              {STEPS.map((step, index) => (
                <li
                  key={step.number}
                  className="py-8 first:pt-2 last:pb-2 md:py-10"
                >
                  <Reveal index={index} y={14}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline md:gap-6">
                      <span className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-light leading-none text-brass-light [font-variant-numeric:lining-nums_tabular-nums] md:col-span-3">
                        {step.number}
                      </span>

                      <div className="md:col-span-9">
                        <h3 className="font-display text-2xl font-medium leading-[1.25] text-paper">
                          {step.title}
                        </h3>
                        <p className="mt-3 text-base leading-[1.65] text-paper/80">
                          {step.lineOne}
                        </p>
                        <p className="mt-1 text-base leading-[1.65] text-paper/80">
                          {step.lineTwo}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
