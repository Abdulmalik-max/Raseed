import { beforeEach, describe, expect, it } from 'vitest';
import { useFavoritesStore } from '@/stores/useFavoritesStore';
import { useOrderStore } from '@/stores/useOrderStore';
import { useThemeStore } from '@/stores/useThemeStore';
import { useWalletStore } from '@/stores/useWalletStore';

describe('Zustand Stores', () => {
  beforeEach(() => {
    useWalletStore.setState({ balance: 100, ledger: [], usedTxnIds: [] });
    useFavoritesStore.setState({ favorites: [] });
    useOrderStore.setState({
      orders: [],
      orderStatuses: {},
      savedPlayerIds: [],
      merchantStats: { spendSar: 0, profitSar: 0, count: 0 },
      lastReceipt: null,
    });
    useThemeStore.setState({ theme: 'dark' });
  });

  it('handles wallet deposits and deductions cleanly', () => {
    const { deposit, deduct, isBalanceSufficient } = useWalletStore.getState();

    expect(isBalanceSufficient(100)).toBe(true);
    expect(isBalanceSufficient(150)).toBe(false);

    deposit({
      amountSAR: 50,
      methodName: 'محفظة جيب (Jaib)',
      txnId: 'TX10001',
      duplicateKey: 'jaib:tx10001',
      orderNum: '#DEP111111',
      localAmount: '7,000 YER',
      date: 'اليوم',
    });

    expect(useWalletStore.getState().balance).toBe(150);
    expect(useWalletStore.getState().usedTxnIds).toContain('jaib:tx10001');
    expect(useWalletStore.getState().ledger).toHaveLength(1);

    deduct({
      amountSAR: 20,
      methodLabel: 'رصيد المحفظة الإلكترونية',
      details: 'PUBG Mobile — 60 UC شدة',
      target: '5128493021',
      localAmount: '20.00 ر.س',
      orderNum: '#222222',
      date: 'اليوم',
    });

    expect(useWalletStore.getState().balance).toBe(130);
    expect(useWalletStore.getState().ledger).toHaveLength(2);
  });

  it('toggles favorites and finds orders by query', () => {
    const added = useFavoritesStore.getState().toggleFavorite('PUBG Mobile');
    expect(added).toBe(true);
    expect(useFavoritesStore.getState().isFavorite('PUBG Mobile')).toBe(true);

    const removed = useFavoritesStore.getState().toggleFavorite('PUBG Mobile');
    expect(removed).toBe(false);
    expect(useFavoritesStore.getState().isFavorite('PUBG Mobile')).toBe(false);

    useOrderStore.getState().addOrder({
      orderNum: '#849201',
      appName: 'PUBG Mobile',
      pkgName: '60 UC شدة',
      playerId: '5128493021',
      payMethod: 'رصيد المحفظة الإلكترونية',
      amountDisplay: '19.99 ر.س',
      date: 'اليوم',
    });

    const found = useOrderStore.getState().findOrderByQuery('849201');
    expect(found).not.toBeNull();
    expect(found?.appName).toBe('PUBG Mobile');
  });

  it('toggles dark and light themes on documentElement', () => {
    useThemeStore.getState().toggleTheme();
    expect(useThemeStore.getState().theme).toBe('light');
    expect(document.documentElement.getAttribute('data-bs-theme')).toBe('light');

    useThemeStore.getState().toggleTheme();
    expect(useThemeStore.getState().theme).toBe('dark');
    expect(document.documentElement.getAttribute('data-bs-theme')).toBe('dark');
  });
});
