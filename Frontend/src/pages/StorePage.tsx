import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { type CategoryFilter, CategoryPills } from '@/components/product/CategoryPills';
import { EditorialHero } from '@/components/product/EditorialHero';
import { FavoritesStrip } from '@/components/product/FavoritesStrip';
import { PaymentCoverageShowcase } from '@/components/product/PaymentCoverageShowcase';
import { ProductGrid } from '@/components/product/ProductGrid';
import { TrustStrip } from '@/components/product/TrustStrip';
import { CATALOG_SECTIONS } from '@/data/catalog';
import { useDebounce } from '@/hooks/useDebounce';
import type { Product } from '@/schemas';
import { useCartStore } from '@/stores/useCartStore';
import { useUiStore } from '@/stores/useUiStore';

export default function StorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const catalogRef = useRef<HTMLDivElement>(null);

  const searchQuery = useUiStore((s) => s.searchQuery);
  const setSearchQuery = useUiStore((s) => s.setSearchQuery);
  const openModal = useUiStore((s) => s.openModal);
  const openProductCheckout = useCartStore((s) => s.openProductCheckout);

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');

  const debouncedQuery = useDebounce(searchQuery, 150);

  // Auto-open deposit modal if navigated via /?open=wallet
  useEffect(() => {
    if (searchParams.get('open') === 'wallet') {
      openModal('wallet');
      const next = new URLSearchParams(searchParams);
      next.delete('open');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams, openModal]);

  // Support hash anchors like /#sec-games
  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location.hash]);

  const filteredSections = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();

    return CATALOG_SECTIONS.map((sec) => {
      const items = sec.items.filter((product) => {
        const matchesCat =
          activeCategory === 'all' ||
          (activeCategory === 'new' ? product.isNew : sec.cat === activeCategory);
        if (!matchesCat) return false;
        if (!q) return true;
        return `${product.name} ${product.nameEn} ${sec.label}`.toLowerCase().includes(q);
      });

      return { ...sec, items };
    }).filter((sec) => sec.items.length > 0);
  }, [activeCategory, debouncedQuery]);

  const handleSelectProduct = (product: Product) => {
    openProductCheckout(product);
    openModal('topup');
  };

  const handleQuickTag = (query: string) => {
    setActiveCategory('all');
    setSearchQuery(query);
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
  };

  return (
    <>
      <EditorialHero onQuickTag={handleQuickTag} />
      <TrustStrip />
      <PaymentCoverageShowcase />

      <div ref={catalogRef}>
        <CategoryPills
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </div>

      <FavoritesStrip onSelectProduct={handleSelectProduct} />

      <ProductGrid
        sections={filteredSections}
        showFeaturedLayout={activeCategory === 'all' && !debouncedQuery.trim()}
        onSelectProduct={handleSelectProduct}
        onResetFilters={handleResetFilters}
      />
    </>
  );
}
