import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { Providers } from '@/app/providers';
import { PageShell } from '@/components/layout/PageShell';
import StorePage from '@/pages/StorePage';
import { useAuthStore } from '@/stores/useAuthStore';
import { useOrderStore } from '@/stores/useOrderStore';
import { useWalletStore } from '@/stores/useWalletStore';

function renderStoreApp() {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <PageShell />,
        children: [{ path: 'home', element: <StorePage /> }],
      },
    ],
    { initialEntries: ['/home'] }
  );

  return render(
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  );
}

describe('Storefront & Checkout Flow Integration', () => {
  beforeEach(() => {
    useAuthStore.setState({
      isAuthenticated: true,
      user: { name: 'أحمد', email: 'test@raseed.app', role: 'user', loggedInAt: '2026-01-01' },
    });
    useWalletStore.setState({ balance: 100, ledger: [], usedTxnIds: [] });
    useOrderStore.setState({ orders: [], lastReceipt: null });
  });

  it('filters catalog by category and completes a 2-step wallet checkout', async () => {
    const user = userEvent.setup();
    renderStoreApp();

    // Category filter pill exists with exact count
    const pcTab = screen.getByRole('tab', { name: 'الكمبيوتر (3)' });
    await user.click(pcTab);

    expect(screen.getByText('Windows 11 Pro')).toBeInTheDocument();
    expect(screen.queryByText('PUBG Mobile')).not.toBeInTheDocument();

    // Return to All and search PUBG
    await user.click(screen.getByRole('tab', { name: 'الكل (72)' }));
    const searchInputs = screen.getAllByPlaceholderText('ابحث عن لعبة، بطاقة، أو اشتراك...');
    await user.type(searchInputs[0], 'PUBG Mobile');

    await waitFor(() => {
      expect(screen.getByText('PUBG Mobile')).toBeInTheDocument();
      expect(screen.queryByText('Free Fire')).not.toBeInTheDocument();
    });

    // Open PUBG Mobile checkout wizard
    await user.click(screen.getByTitle('اضغط لشحن PUBG Mobile'));

    expect(await screen.findByText('حدد الباقة المطلوبة:')).toBeInTheDocument();

    const playerInput = screen.getByLabelText(/أدخل معرف اللاعب/);
    await user.type(playerInput, '5128493021');

    await user.click(screen.getByRole('button', { name: 'المتابعة للدفع' }));
    expect(screen.getByText('اختر طريقة الدفع:')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'تأكيد وإتمام الشحن' }));

    await waitFor(() => {
      expect(screen.getByText('تم تأكيد طلب الشحن بنجاح')).toBeInTheDocument();
    });

    // Wallet deducted: 100 - 19.99 = 80.01
    expect(useWalletStore.getState().balance).toBe(80.01);
    expect(useOrderStore.getState().orders).toHaveLength(1);
  });
});
