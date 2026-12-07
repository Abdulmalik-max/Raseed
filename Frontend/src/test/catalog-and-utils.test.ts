import { describe, expect, it } from 'vitest';
import { ALL_PRODUCTS, CATALOG_SECTIONS, findProduct } from '@/data/catalog';
import {
  calculateSarEquivalent,
  DEFAULT_RATES,
  formatCurrency,
  getUsdToSarRate,
} from '@/data/exchange-rates';
import { getMethodsByCountry, PAYMENT_LIST, PAYMENT_METHODS } from '@/data/payment-methods';
import { validateTxnForMethod, verifyDepositTransaction } from '@/lib/utils';
import { ProductSchema } from '@/schemas';

describe('RASEED Catalog & Data Integrity', () => {
  it('contains all 72 products across 6 categories and passes Zod ProductSchema', () => {
    expect(ALL_PRODUCTS).toHaveLength(72);
    expect(CATALOG_SECTIONS).toHaveLength(6);
    ALL_PRODUCTS.forEach((product) => {
      expect(() => ProductSchema.parse(product)).not.toThrow();
    });

    const counts = Object.fromEntries(CATALOG_SECTIONS.map((s) => [s.cat, s.items.length]));
    expect(counts).toEqual({
      games: 34,
      cards: 7,
      services: 11,
      entertainment: 5,
      chat: 12,
      pc: 3,
    });
  });

  it('finds products by name or slug and provides tailored packages', () => {
    const pubg = findProduct('PUBG Mobile');
    expect(pubg).not.toBeNull();
    expect(pubg?.packages.length).toBe(6);
    expect(pubg?.packages[0].name).toBe('60 UC شدة');
  });

  it('contains all 12 payment methods across 4 regions without spaces in image paths', () => {
    expect(PAYMENT_LIST).toHaveLength(12);
    expect(getMethodsByCountry('ye')).toHaveLength(6);
    expect(getMethodsByCountry('sa')).toHaveLength(4);
    expect(getMethodsByCountry('iq')).toHaveLength(1);
    expect(getMethodsByCountry('global')).toHaveLength(1);

    PAYMENT_LIST.forEach((m) => {
      expect(m.image).not.toMatch(/\s|%20/);
    });
  });
});

describe('Currency & Exchange Rate Helpers', () => {
  it('formats SAR, YER, and USD properly', () => {
    expect(formatCurrency(100, 'SAR', DEFAULT_RATES)).toBe('100.00 ر.س');
    expect(formatCurrency(10, 'YER', DEFAULT_RATES)).toBe('1,400 ر.ي');
    expect(formatCurrency(3.75, 'USD', DEFAULT_RATES)).toBe('1.00 $');
    expect(getUsdToSarRate(DEFAULT_RATES)).toBe(3.75);
  });

  it('calculates SAR equivalents from regional currencies', () => {
    expect(calculateSarEquivalent(14000, 'YER', DEFAULT_RATES)).toBe(100);
    expect(calculateSarEquivalent(10, 'USD', DEFAULT_RATES)).toBe(37.5);
    expect(calculateSarEquivalent(3500, 'IQD', DEFAULT_RATES)).toBe(10);
  });
});

describe('Transaction Validation & Duplicate Prevention', () => {
  it('validates card PINs strictly (12-18 digits)', () => {
    const sawa = PAYMENT_METHODS.sawa;
    expect(validateTxnForMethod(sawa, '12345').ok).toBe(false);
    expect(validateTxnForMethod(sawa, '1234-5678-9012-34').normalized).toBe('12345678901234');
  });

  it('validates wallet/bank txn IDs and rejects duplicates', async () => {
    const jaib = PAYMENT_METHODS.jaib;
    const valid = validateTxnForMethod(jaib, 'tx8923410');
    expect(valid.ok).toBe(true);
    expect(valid.normalized).toBe('TX8923410');

    const dupResult = await verifyDepositTransaction({
      method: jaib,
      amount: 14000,
      normalizedTxn: 'TX8923410',
      usedTxns: ['jaib:tx8923410'],
      rates: DEFAULT_RATES,
    });
    expect(dupResult.matched).toBe(false);
    expect(dupResult.status).toBe('duplicate');
  });
});
