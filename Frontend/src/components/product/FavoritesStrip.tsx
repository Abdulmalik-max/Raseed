import { Link } from 'react-router-dom';
import { findProduct } from '@/data/catalog';
import { useCurrency } from '@/hooks/useCurrency';
import type { Product } from '@/schemas';
import { useFavoritesStore } from '@/stores/useFavoritesStore';
import { useOrderStore } from '@/stores/useOrderStore';

interface FavoritesStripProps {
  onSelectProduct: (product: Product) => void;
}

/**
 * Quick reorder & favorites strip shown above catalog when user has favorites or recent orders.
 */
export function FavoritesStrip({ onSelectProduct }: FavoritesStripProps) {
  const favorites = useFavoritesStore((s) => s.favorites);
  const orders = useOrderStore((s) => s.orders);
  const { fmt } = useCurrency();

  const combined: Array<{ product: Product; tag: string }> = [];
  const seen = new Set<string>();

  favorites.forEach((name) => {
    if (!seen.has(name)) {
      const product = findProduct(name);
      if (product) {
        seen.add(name);
        combined.push({ product, tag: 'مفضلة ★' });
      }
    }
  });

  orders
    .filter((o) => !String(o.orderNum || '').startsWith('#DEP'))
    .forEach((o) => {
      if (!seen.has(o.appName) && combined.length < 6) {
        const product = findProduct(o.appName);
        if (product) {
          seen.add(o.appName);
          combined.push({ product, tag: 'آخر طلب' });
        }
      }
    });

  if (combined.length === 0) return null;

  return (
    <section className="quick-reorder-strip" aria-label="المفضلة وآخر الطلبات">
      <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
        <h2 className="mb-0" style={{ fontSize: '0.86rem' }}>
          الوصول السريع — المفضلة وآخر الطلبات
        </h2>
        <Link to="/wallet" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
          كشف المحفظة ←
        </Link>
      </div>

      <div className="qrs-row">
        {combined.map(({ product, tag }) => (
          <button
            key={product.id}
            type="button"
            className="qrs-chip"
            onClick={() => onSelectProduct(product)}
          >
            <img src={product.image} alt={product.name} loading="lazy" />
            <span>
              <span className="d-block fw-bold" style={{ fontSize: '0.8rem', fontFamily: 'var(--font-display)' }}>
                {product.name}
              </span>
              <span className="d-block text-muted" style={{ fontSize: '0.7rem' }} dir="ltr">
                {tag} • {fmt(product.priceSAR)}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
