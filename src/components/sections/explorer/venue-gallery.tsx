'use client';

import { useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, type PanInfo } from 'motion/react';
import { ArchImageSkeleton } from '@/components/sections/explorer/grid-skeleton';
import type { VenueImage } from '@/types/venue';

interface VenueGalleryProps {
  images: readonly VenueImage[];
  venueName: string;
}

const SWIPE_OFFSET_THRESHOLD = 45;
const SWIPE_VELOCITY_THRESHOLD = 300;

export function VenueGallery({ images, venueName }: VenueGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedSrcs, setLoadedSrcs] = useState<Record<string, boolean>>({});

  const total = images.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const activeImage = images[safeIndex];
  const isLoaded = activeImage ? Boolean(loadedSrcs[activeImage.src]) : true;

  function goPrev() {
    if (total <= 1) {
      return;
    }
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  function goNext() {
    if (total <= 1) {
      return;
    }
    setActiveIndex((prev) => (prev + 1) % total);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  }

  function handleDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (total <= 1) {
      return;
    }

    if (
      info.offset.x < -SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x < -SWIPE_VELOCITY_THRESHOLD
    ) {
      goNext();
    } else if (
      info.offset.x > SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x > SWIPE_VELOCITY_THRESHOLD
    ) {
      goPrev();
    }
  }

  if (!activeImage) {
    return null;
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${venueName} photo gallery`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl bg-paper-2">
        <ArchImageSkeleton
          className={`pointer-events-none absolute inset-0 z-10 rounded-none transition-opacity duration-300 ${
            isLoaded ? 'opacity-0' : 'opacity-100'
          }`}
        />

        <motion.div
          key={activeImage.src}
          drag={total > 1 ? 'x' : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.16}
          onDragEnd={handleDragEnd}
          className="relative h-full w-full touch-pan-y"
        >
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            sizes="(max-width: 1023px) 92vw, 500px"
            onLoad={() =>
              setLoadedSrcs((prev) => ({ ...prev, [activeImage.src]: true }))
            }
            className="pointer-events-none object-cover saturate-[0.94] select-none"
          />
        </motion.div>

        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 z-20 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-paper/90 text-ink transition-colors hover:border-forest hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 z-20 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-paper/90 text-ink transition-colors hover:border-forest hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </>
        ) : null}
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-3 text-xs text-ink-3">
        <span>Photo: {activeImage.credit} (Unsplash)</span>
        <span className="[font-variant-numeric:lining-nums_tabular-nums]">
          {safeIndex + 1} / {total}
        </span>
      </div>

      {total > 1 ? (
        <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
          {images.map((image, index) => {
            const isSelected = index === safeIndex;

            return (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View photo ${index + 1} of ${total}`}
                aria-current={isSelected}
                className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded border-2 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                  isSelected
                    ? 'border-forest opacity-100'
                    : 'border-transparent opacity-65 hover:opacity-100'
                }`}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}