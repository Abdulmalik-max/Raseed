import { useState } from 'react';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  forceDarkSurface?: boolean;
  className?: string;
}

/**
 * Adaptive RASEED brand logo with dark/light image swap and inline wordmark fallback.
 */
export function BrandLogo({
  size = 'md',
  forceDarkSurface = false,
  className,
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className={cn('d-inline-flex align-items-center gap-2', className)}>
        <svg
          width={size === 'sm' ? 32 : 40}
          height={size === 'sm' ? 24 : 28}
          viewBox="0 0 48 34"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="0.5"
            y="0.5"
            width="47"
            height="33"
            rx="5"
            fill="#09090B"
            stroke="#27272A"
          />
          <path
            d="M5 5.5C5 4.67 5.67 4 6.5 4H28L20.5 16.5H27L16.5 30H6.5C5.67 30 5 29.33 5 28.5V5.5Z"
            fill="#EF233C"
          />
          <path
            d="M31.5 4H41.5C42.33 4 43 4.67 43 5.5V28.5C43 29.33 42.33 30 41.5 30H20L29.5 18H23L31.5 4Z"
            fill="#FFFFFF"
          />
        </svg>
        <span className="d-flex flex-column lh-1">
          <span
            className="fw-bold"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: size === 'sm' ? '0.94rem' : '1.08rem',
              color: forceDarkSurface ? '#FFFFFF' : 'var(--text)',
            }}
          >
            رصيد
          </span>
          <span
            className="font-monospace fw-bold"
            style={{
              fontSize: size === 'sm' ? '0.56rem' : '0.62rem',
              letterSpacing: '0.2em',
              color: '#EF233C',
            }}
          >
            RASEED
          </span>
        </span>
      </span>
    );
  }

  return (
    <span
      className={cn('brand-logo-media', className)}
      style={{ height: size === 'sm' ? '30px' : '36px' }}
    >
      {forceDarkSurface ? (
        <img
          src="/images/logo-dark.png"
          alt="رصيد RASEED"
          className="brand-logo-img"
          onError={() => setFailed(true)}
        />
      ) : (
        <>
          <img
            src="/images/logo-dark.png"
            alt="رصيد RASEED"
            className="brand-logo-img logo-for-dark"
            onError={() => setFailed(true)}
          />
          <img
            src="/images/logo-light.png"
            alt="رصيد RASEED"
            className="brand-logo-img logo-for-light"
            onError={() => setFailed(true)}
          />
        </>
      )}
    </span>
  );
}
