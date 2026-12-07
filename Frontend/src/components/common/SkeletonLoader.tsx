interface SkeletonLoaderProps {
  count?: number;
  variant?: 'cards' | 'page';
}

/**
 * Shimmer skeleton loader used for lazy route suspense and loading states.
 */
export function SkeletonLoader({ count = 6, variant = 'page' }: SkeletonLoaderProps) {
  if (variant === 'cards') {
    return (
      <div className="app-grid" aria-busy="true" aria-label="جاري التحميل">
        {Array.from({ length: count }).map((_, idx) => (
          <div
            key={idx}
            className="raseed-panel d-flex flex-column align-items-center gap-2 py-3"
          >
            <div className="skeleton-shimmer" style={{ width: 56, height: 56 }} />
            <div className="skeleton-shimmer" style={{ width: '72%', height: 14 }} />
            <div className="skeleton-shimmer" style={{ width: '50%', height: 22 }} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="container-xxl py-4" aria-busy="true" aria-label="جاري تحميل الصفحة">
      <div className="skeleton-shimmer mb-3" style={{ height: 140, width: '100%' }} />
      <div className="row g-3">
        <div className="col-12 col-md-4">
          <div className="skeleton-shimmer" style={{ height: 96 }} />
        </div>
        <div className="col-12 col-md-4">
          <div className="skeleton-shimmer" style={{ height: 96 }} />
        </div>
        <div className="col-12 col-md-4">
          <div className="skeleton-shimmer" style={{ height: 96 }} />
        </div>
      </div>
    </div>
  );
}
