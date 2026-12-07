import { useCurrency } from '@/hooks/useCurrency';
import { cn } from '@/lib/utils';
import type { Package } from '@/schemas';

interface PackageSelectorProps {
  packages: Package[];
  selectedPackageId?: string;
  onSelect: (pkg: Package) => void;
}

/**
 * Package selection cards for Step 1 of checkout.
 */
export function PackageSelector({ packages, selectedPackageId, onSelect }: PackageSelectorProps) {
  const { fmt } = useCurrency();

  return (
    <div>
      <div className="step-label">
        <span className="num">1</span>
        <span>حدد الباقة المطلوبة:</span>
      </div>

      <div className="pkg-grid">
        {packages.map((pkg) => {
          const active = pkg.id === selectedPackageId;
          return (
            <button
              key={pkg.id}
              type="button"
              className={cn('pkg-card', active && 'active')}
              onClick={() => onSelect(pkg)}
              aria-pressed={active}
            >
              {pkg.badge && <span className="pkg-badge">{pkg.badge}</span>}
              <span className="pkg-name">{pkg.name}</span>
              <span className="pkg-price" dir="ltr">
                {fmt(pkg.priceSAR)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
