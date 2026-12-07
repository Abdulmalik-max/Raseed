import { Search, X } from 'lucide-react';
import { CATALOG_CATEGORIES, CATALOG_SECTIONS } from '@/data/catalog';
import { cn } from '@/lib/utils';
import type { ProductCategory } from '@/schemas';

export type CategoryFilter = ProductCategory | 'all' | 'new';

interface CategoryPillsProps {
  activeCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

/**
 * Category pills filter bar + responsive search.
 */
export function CategoryPills({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: CategoryPillsProps) {
  const countMap: Partial<Record<CategoryFilter, number>> = {
    all: CATALOG_SECTIONS.reduce((sum, s) => sum + s.items.length, 0),
  };
  CATALOG_SECTIONS.forEach((s) => {
    countMap[s.cat] = s.items.length;
  });

  return (
    <div className="catalog-toolbar">
      <div className="header-search-box d-flex d-xl-none mb-2 w-100" style={{ maxWidth: 'none' }}>
        <Search size={16} className="search-icon" aria-hidden="true" />
        <input
          type="text"
          className="form-control header-search-input"
          placeholder="ابحث عن لعبة، بطاقة، أو اشتراك..."
          aria-label="ابحث عن لعبة، بطاقة، أو اشتراك"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery.trim().length > 0 && (
          <button
            type="button"
            className="search-clear"
            aria-label="مسح البحث"
            onClick={() => onSearchChange('')}
          >
            <X size={13} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="d-flex align-items-center justify-content-between gap-3">
        <div className="cat-pills flex-grow-1" role="tablist" aria-label="تصنيفات المتجر">
          {CATALOG_CATEGORIES.map((cat) => {
            const count = countMap[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={cn('cat-pill', activeCategory === cat.id && 'active')}
                onClick={() => onSelectCategory(cat.id)}
              >
                {count !== undefined ? `${cat.label} (${count})` : cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
