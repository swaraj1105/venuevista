interface ArchImageSkeletonProps {
  className?: string;
}

export function ArchImageSkeleton({ className = '' }: ArchImageSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`vv-shimmer rounded-t-full bg-paper-2 ${className}`.trim()}
    />
  );
}

export function GridSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading venues"
      className="mx-auto w-full max-w-7xl px-5 py-[var(--section-y)] md:px-8 lg:px-12"
    >
      <div className="space-y-4">
        <div className="h-3.5 w-32 bg-paper-2" />
        <div className="h-px w-16 bg-line" />
        <div className="h-12 w-72 max-w-full bg-paper-2" />
      </div>

      <div className="mt-10 border-y border-line py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 5 }, (_, index) => (
              <div
                key={index}
                className="h-10 w-24 rounded-full bg-paper-2"
              />
            ))}
          </div>
          <div className="h-10 w-40 bg-paper-2" />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="h-4 w-32 bg-paper-2" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} aria-hidden="true">
            <ArchImageSkeleton className="aspect-[4/5] w-full" />
            <div className="mt-4 border-t border-line pt-4">
              <div className="h-6 w-3/4 bg-paper-2" />
              <div className="mt-2 h-4 w-1/2 bg-paper-2" />
              <div className="mt-3 flex items-center justify-between">
                <div className="h-4 w-24 bg-paper-2" />
                <div className="h-5 w-20 bg-paper-2" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}