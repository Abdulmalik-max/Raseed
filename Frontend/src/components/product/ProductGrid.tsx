import { SearchX } from 'lucide-react';
import { EmptyState } from '@/components/common/EmptyState';
import { ProductCard } from '@/components/product/ProductCard';
import type { CatalogSection } from '@/data/catalog';
import type { Product } from '@/schemas';

interface ProductGridProps {
  sections: CatalogSection[];
  showFeaturedLayout?: boolean;
  onSelectProduct: (p: Product) => void;
  onResetFilters: () => void;
}

/**
 * Renders filtered product sections with content-aware featured sizing or an actionable empty state.
 */
export function ProductGrid({
  sections,
  showFeaturedLayout = true,
  onSelectProduct,
  onResetFilters,
}: ProductGridProps) {
  const totalCount = sections.reduce((sum, s) => sum + s.items.length, 0);

  if (totalCount === 0) {
    return (
      <EmptyState
        icon={<SearchX size={30} />}
        title="لم يتم العثور على نتائج"
        description="تأكد من كتابة الاسم بدقة أو تصفح الأقسام أعلاه."
        action={
          <button type="button" className="btn btn-brand" onClick={onResetFilters}>
            عرض جميع الخدمات (72)
          </button>
        }
      />
    );
  }

  return (
    <div className="d-flex flex-column gap-4 gap-md-5">
      {sections.map((sec) => (
        <section key={sec.cat} id={`sec-${sec.cat}`} className="app-section">
          <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
            <h2 className="section-title">
              <span>{sec.label}</span>
              <span className="section-count">{sec.items.length}</span>
            </h2>
          </div>

          <div className="app-grid">
            {sec.items.map((product, idx) => {
              const isFeatured = showFeaturedLayout && sec.cat === 'games' && idx < 2;
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  featured={isFeatured}
                  onSelect={onSelectProduct}
                />
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
