import { Check } from 'lucide-react';
import { Fragment, useMemo } from 'react';
import { cn } from '@/lib/utils';
import type { PaymentMethod } from '@/schemas';

interface PaymentMethodCardProps {
  methods: PaymentMethod[];
  selectedId: string;
  onSelect: (id: string) => void;
}

interface MethodGroup {
  title: string;
  items: PaymentMethod[];
}

/**
 * Grouped payment method selection grid shared by DepositWizard and CheckoutWizard.
 */
export function PaymentMethodCard({ methods, selectedId, onSelect }: PaymentMethodCardProps) {
  const grouped = useMemo(() => {
    const groups: MethodGroup[] = [];
    const seen = new Map<string, MethodGroup>();
    methods.forEach((method) => {
      const title = method.categoryTitle || '';
      let group = seen.get(title);
      if (!group) {
        group = { title, items: [] };
        seen.set(title, group);
        groups.push(group);
      }
      group.items.push(method);
    });
    return groups;
  }, [methods]);

  return (
    <div className="deposit-methods-grid">
      {grouped.map((group) => (
        <Fragment key={group.title || 'default'}>
          {group.title && (
            <div className="deposit-category-heading">
              <span>{group.title}</span>
            </div>
          )}

          {group.items.map((method) => {
            const isSelected = method.id === selectedId;
            const subtext = method.isCard
              ? 'شحن فوري بالكرت'
              : method.id === 'binance'
                ? 'Binance Pay / USDT'
                : method.accountLabel.replace(':', '');

            return (
              <button
                key={method.id}
                type="button"
                className={cn('deposit-method-btn', isSelected && 'active')}
                onClick={() => onSelect(method.id)}
                aria-pressed={isSelected}
              >
                <div className="d-flex align-items-center gap-3 w-100">
                  <div className="dm-logo-wrap">
                    <img src={method.image} alt={method.name} loading="lazy" />
                  </div>

                  <div className="d-flex flex-column flex-grow-1 min-w-0">
                    <div className="d-flex align-items-center justify-content-between gap-2">
                      <span
                        className={cn('fw-bold text-truncate', isSelected && 'text-brand-light')}
                        style={{ fontSize: '0.86rem', fontFamily: 'var(--font-display)' }}
                      >
                        {method.name}
                      </span>
                      {isSelected && (
                        <span
                          className="d-inline-flex align-items-center justify-content-center rounded-circle text-white flex-shrink-0"
                          style={{ width: 18, height: 18, background: 'var(--brand)' }}
                          aria-hidden="true"
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
                      )}
                    </div>
                    <span className="text-muted text-truncate" style={{ fontSize: '0.72rem' }}>
                      {subtext}
                    </span>
                  </div>
                </div>

                <div
                  className="d-flex align-items-center gap-2 flex-wrap w-100 pt-2"
                  style={{ fontSize: '0.71rem', borderTop: '1px dashed var(--border)' }}
                >
                  <span
                    className="px-2 py-0 rounded-1 border font-monospace fw-semibold"
                    style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
                  >
                    {method.currency}
                  </span>
                  <span className="text-secondary">• رسوم 0%</span>
                  <span className="text-secondary">• إيداع فوري</span>
                </div>
              </button>
            );
          })}
        </Fragment>
      ))}
    </div>
  );
}
