import { ArrowLeft, Star } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useCurrency } from '@/hooks/useCurrency';
import { cn } from '@/lib/utils';
import type { Product } from '@/schemas';
import { useFavoritesStore } from '@/stores/useFavoritesStore';
import { useUiStore } from '@/stores/useUiStore';

interface ProductCardProps {
  product: Product;
  featured?: boolean;
  onSelect: (product: Product) => void;
}

/**
 * Glassmorphic product card with larger visual footprint, package count meta, and hover action cue.
 */
export function ProductCard({ product, featured = false, onSelect }: ProductCardProps) {
  const { fmt } = useCurrency();
  const isFav = useFavoritesStore((s) => s.favorites.includes(product.name));
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);
  const showToast = useUiStore((s) => s.showToast);

  const handleToggleFav = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const added = toggleFavorite(product.name);
    showToast(
      added ? `تمت إضافة ${product.name} إلى المفضلة` : `تمت إزالة ${product.name} من المفضلة`
    );
  };

  const pkgCount = product.packages?.length || 1;

  return (
    <div className={cn('app-card-col', featured && 'is-featured')}>
      <button
        type="button"
        className="app-card"
        onClick={() => onSelect(product)}
        title={`اضغط لشحن ${product.name}`}
      >
        <span className="app-card-top">
          <span className="app-icon">
            <img src={product.image} alt={product.name} loading="lazy" />
          </span>

          <span className="app-card-meta">
            <span className="d-flex align-items-center gap-2 flex-wrap">
              <span className="app-name">{product.name}</span>
              {product.isNew ? (
                <span className="app-tile-badge is-new flex-shrink-0">جديد</span>
              ) : (
                featured && (
                  <span className="app-tile-badge is-popular flex-shrink-0">الأكثر طلباً</span>
                )
              )}
            </span>
            <span className="app-card-sub">
              {product.categoryLabel} • {pkgCount} باقات متاحة
            </span>
          </span>
        </span>

        <span className="app-card-bottom">
          <span className="app-price-stack">
            <span className="app-price-label">يبدأ من</span>
            <span className="app-price" dir="ltr">
              {fmt(product.priceSAR)}
            </span>
          </span>

          <span className="app-action-pill" aria-hidden="true">
            <span>شحن فوري</span>
            <ArrowLeft size={13} />
          </span>
        </span>
        <span className="app-card-glow" aria-hidden="true" />
      </button>

      <button
        type="button"
        className={cn('card-fav-btn', isFav && 'is-fav')}
        onClick={handleToggleFav}
        aria-pressed={isFav}
        aria-label={isFav ? `إزالة ${product.name} من المفضلة` : `إضافة ${product.name} للمفضلة`}
        title={isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
      >
        <Star size={15} fill={isFav ? 'currentColor' : 'none'} aria-hidden="true" />
      </button>
    </div>
  );
}
