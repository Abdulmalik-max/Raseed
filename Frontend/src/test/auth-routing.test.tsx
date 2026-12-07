import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, Navigate, RouterProvider } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { Providers } from '@/app/providers';
import { GuestOnlyRoute, ProtectedRoute, RootEntry } from '@/components/auth/RouteGuards';
import { PageShell } from '@/components/layout/PageShell';
import StorePage from '@/pages/StorePage';
import WalletPage from '@/pages/WalletPage';
import DashboardPage from '@/pages/auth/DashboardPage';
import LoginPage from '@/pages/auth/LoginPage';
import { useAuthStore } from '@/stores/useAuthStore';
import { useOrderStore } from '@/stores/useOrderStore';
import { useWalletStore } from '@/stores/useWalletStore';

function renderWithRouter(initialPath: string) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <PageShell />,
        children: [
          { index: true, element: <RootEntry /> },
          {
            element: <ProtectedRoute />,
            children: [
              { path: 'home', element: <StorePage /> },
              { path: 'store', element: <Navigate to="/home" replace /> },
              { path: 'wallet', element: <WalletPage /> },
              { path: 'accounts/dashboard', element: <DashboardPage /> },
            ],
          },
        ],
      },
      {
        path: '/accounts/login',
        element: (
          <GuestOnlyRoute>
            <LoginPage />
          </GuestOnlyRoute>
        ),
      },
    ],
    { initialEntries: [initialPath] }
  );

  return render(
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  );
}

describe('Landing Page & Auth Route Protection', () => {
  beforeEach(() => {
    useAuthStore.setState({ isAuthenticated: false, user: null });
    useWalletStore.setState({ balance: 100, ledger: [], usedTxnIds: [] });
    useOrderStore.setState({ orders: [], lastReceipt: null });
  });

  it('shows the public landing page on "/" for unauthenticated visitors and hides store tools', async () => {
    renderWithRouter('/');

    expect(
      await screen.findByText(/بوابتك الموثوقة لشحن الألعاب والبطاقات الرقمية/)
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'إنشاء حساب مجاني' })).toBeInTheDocument();
    expect(screen.queryByRole('tab', { name: 'الكل (72)' })).not.toBeInTheDocument();
    expect(screen.queryByTitle('رصيد المحفظة وشحن الرصيد')).not.toBeInTheDocument();
  });

  it.each(['/home', '/store', '/wallet', '/accounts/dashboard'])(
    'redirects unauthenticated visitor from %s to /accounts/login',
    async (protectedPath) => {
      renderWithRouter(protectedPath);

      expect(
        await screen.findByText('يرجى تسجيل الدخول أولاً للوصول إلى المتجر وصفحات الحساب.')
      ).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'تسجيل الدخول' })).toBeInTheDocument();
    }
  );

  it('logs in and redirects back to the requested protected home store page', async () => {
    const user = userEvent.setup();
    renderWithRouter('/home');

    expect(await screen.findByRole('heading', { name: 'تسجيل الدخول' })).toBeInTheDocument();

    await user.type(screen.getByLabelText('البريد الإلكتروني أو رقم الهاتف'), 'ali@example.com');
    await user.type(screen.getByLabelText('كلمة المرور'), 'secret123');
    await user.click(screen.getByRole('button', { name: 'تسجيل الدخول' }));

    await waitFor(
      () => {
        expect(screen.getByRole('tab', { name: 'الكل (72)' })).toBeInTheDocument();
      },
      { timeout: 3000 }
    );
    expect(useAuthStore.getState().isAuthenticated).toBe(true);
    expect(screen.getByTitle('رصيد المحفظة وشحن الرصيد')).toBeInTheDocument();
  });

  it('forwards authenticated users from "/" to "/home"', async () => {
    useAuthStore.setState({
      isAuthenticated: true,
      user: { name: 'سالم', email: 'salem@example.com', role: 'user', loggedInAt: '2026-01-01' },
    });

    renderWithRouter('/');

    expect(await screen.findByRole('tab', { name: 'الكل (72)' })).toBeInTheDocument();
  });
});
