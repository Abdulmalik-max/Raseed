import { useCallback } from 'react';
import { formatCurrency } from '@/data/exchange-rates';
import { useCurrencyStore } from '@/stores/useCurrencyStore';

/**
 * Format SAR amounts into the user's selected display currency.
 */
export function useCurrency() {
  const currency = useCurrencyStore((s) => s.currency);
  const rates = useCurrencyStore((s) => s.rates);
  const setCurrency = useCurrencyStore((s) => s.setCurrency);

  const fmt = useCallback(
    (sarAmount: number) => formatCurrency(sarAmount, currency, rates),
    [currency, rates]
  );

  return { currency, rates, setCurrency, fmt };
}
