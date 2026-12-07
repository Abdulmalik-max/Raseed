import type {
  CountryId,
  DisplayCurrency,
  ExchangeRates,
  PaymentCurrency,
} from '@/schemas';

/**
 * Default exchange rates relative to 1 SAR base unit.
 */
export const DEFAULT_RATES: ExchangeRates = {
  SAR: 1,
  YER: 140,
  USD: 1 / 3.75,
};

export const CURRENCY_SYMBOLS: Record<PaymentCurrency, string> = {
  SAR: 'ر.س',
  YER: 'ر.ي',
  USD: '$',
  IQD: 'د.ع',
};

export const CURRENCY_OPTIONS: Array<{
  value: DisplayCurrency;
  label: string;
  fullName: string;
}> = [
  { value: 'SAR', label: 'ر.س', fullName: 'ريال سعودي (ر.س)' },
  { value: 'YER', label: 'ر.ي', fullName: 'ريال يمني (ر.ي)' },
  { value: 'USD', label: '$', fullName: 'دولار أمريكي ($)' },
];

export const COUNTRY_NAMES: Record<CountryId, string> = {
  ye: 'اليمن',
  sa: 'السعودية ودول الخليج',
  iq: 'العراق',
  global: 'باقي الدول',
};

/**
 * Derive 1 USD to SAR rate from store rates.
 */
export function getUsdToSarRate(rates: ExchangeRates = DEFAULT_RATES): number {
  return rates.USD && rates.USD > 0 ? 1 / rates.USD : 3.75;
}

/**
 * Convert a local currency amount to SAR equivalent.
 */
export function calculateSarEquivalent(
  amount: number,
  currency: PaymentCurrency,
  rates: ExchangeRates = DEFAULT_RATES
): number {
  const val = Number(amount) || 0;
  if (val <= 0) return 0;
  if (currency === 'SAR') return val;
  if (currency === 'YER') return val / (rates.YER || 140);
  if (currency === 'USD') return val * getUsdToSarRate(rates);
  if (currency === 'IQD') return val / 350;
  return val;
}

/**
 * Format an amount stored in SAR into the target display currency.
 */
export function formatCurrency(
  sarAmount: number,
  currency: DisplayCurrency = 'SAR',
  rates: ExchangeRates = DEFAULT_RATES
): string {
  const rate = rates[currency] || 1;
  const v = Number(sarAmount || 0) * rate;
  let num: string;
  if (currency === 'YER') {
    num = Math.round(v).toLocaleString('en-US');
  } else if (v >= 1000) {
    num = v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  } else {
    num = v.toFixed(2);
  }
  return `${num} ${CURRENCY_SYMBOLS[currency] || 'ر.س'}`;
}

/**
 * Format a SAR amount into a local payment method's currency display for Direct Pay.
 */
export function formatDirectPayAmount(
  sarAmount: number,
  methodCurrency: PaymentCurrency,
  displayCurrency: DisplayCurrency,
  rates: ExchangeRates = DEFAULT_RATES
): string {
  const baseDisplay = formatCurrency(sarAmount, displayCurrency, rates);
  if (methodCurrency === 'YER') {
    const yerVal = Math.round(sarAmount * (rates.YER || 140));
    return `${baseDisplay} (ما يعادل ${yerVal.toLocaleString('en-US')} ر.ي)`;
  }
  if (methodCurrency === 'USD') {
    const usdVal = (sarAmount / getUsdToSarRate(rates)).toFixed(2);
    return `${baseDisplay} (ما يعادل ${usdVal} USDT)`;
  }
  if (methodCurrency === 'IQD') {
    const iqdVal = Math.round(sarAmount * 350);
    return `${baseDisplay} (ما يعادل ${iqdVal.toLocaleString('en-US')} د.ع)`;
  }
  return baseDisplay;
}
