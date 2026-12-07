import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { Toast } from '@/components/common/Toast';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { MobileDrawer } from '@/components/layout/MobileDrawer';
import { NoirBackdrop } from '@/components/layout/NoirBackdrop';
import { useAuthStore } from '@/stores/useAuthStore';
import { useUiStore } from '@/stores/useUiStore';

const CheckoutWizard = lazy(() =>
  import('@/components/checkout/CheckoutWizard').then((m) => ({ default: m.CheckoutWizard }))
);
const ReceiptModal = lazy(() =>
  import('@/components/order/ReceiptModal').then((m) => ({ default: m.ReceiptModal }))
);
const DepositWizard = lazy(() =>
  import('@/components/wallet/DepositWizard').then((m) => ({ default: m.DepositWizard }))
);
const OrdersModal = lazy(() =>
  import('@/components/order/OrdersModal').then((m) => ({ default: m.OrdersModal }))
);

export function PageShell() {
  const activeModal = useUiStore((s) => s.activeModal);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <>
      <NoirBackdrop />

      <a href="#main-content" className="skip-to-content">
        تخطي إلى المحتوى الرئيسي
      </a>

      <Header />
      <MobileDrawer />

      <main id="main-content" className="container-xxl py-4 flex-grow-1 position-relative" style={{ zIndex: 10 }}>
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>

      <Footer />

      {/* Global Interactive Modals (authenticated users only, lazy-loaded on demand) */}
      {isAuthenticated && (
        <Suspense fallback={null}>
          {activeModal === 'topup' && <CheckoutWizard />}
          {activeModal === 'receipt' && <ReceiptModal />}
          {activeModal === 'wallet' && <DepositWizard />}
          {activeModal === 'orders' && <OrdersModal />}
        </Suspense>
      )}
      <Toast />
    </>
  );
}
