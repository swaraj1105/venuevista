'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ArchImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  aspectClassName?: string;
  className?: string;
  imageClassName?: string;
}

export function ArchImage({
  src,
  alt,
  sizes,
  priority = false,
  aspectClassName = 'aspect-[4/5]',
  className = '',
  imageClassName = '',
}: ArchImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-t-full bg-paper-2 ${aspectClassName} ${className}`.trim()}
    >
      {!priority ? (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 bg-paper-2 transition-opacity duration-300 ${
            loaded ? 'opacity-0' : 'opacity-100'
          }`}
        />
      ) : null}

      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        className={`object-cover saturate-[0.94] ${imageClassName}`.trim()}
      />
    </div>
  );
}