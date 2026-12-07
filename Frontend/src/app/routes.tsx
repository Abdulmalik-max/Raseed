import { type ComponentType, lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { GuestOnlyRoute, ProtectedRoute, RootEntry } from '@/components/auth/RouteGuards';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { SkeletonLoader } from '@/components/common/SkeletonLoader';
import { PageShell } from '@/components/layout/PageShell';

const LandingPage = lazy(() => import('@/pages/LandingPage'));
const StorePage = lazy(() => import('@/pages/StorePage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const FAQPage = lazy(() => import('@/pages/FAQPage'));
const TermsPage = lazy(() => import('@/pages/TermsPage'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const TrackOrderPage = lazy(() => import('@/pages/TrackOrderPage'));
const MerchantPage = lazy(() => import('@/pages/MerchantPage'));
const WalletPage = lazy(() => import('@/pages/WalletPage'));
const AdminPage = lazy(() => import('@/pages/AdminPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const SignupPage = lazy(() => import('@/pages/auth/SignupPage'));
const DashboardPage = lazy(() => import('@/pages/auth/DashboardPage'));

function withSuspense(Component: ComponentType) {
  return (
    <Suspense fallback={<SkeletonLoader />}>
      <Component />
    </Suspense>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <PageShell />,
    errorElement: (
      <ErrorBoundary>
        <PageShell />
      </ErrorBoundary>
    ),
    children: [
      { index: true, element: <RootEntry /> },
      { path: 'landing', element: withSuspense(LandingPage) },
      { path: 'about', element: withSuspense(AboutPage) },
      { path: 'faq', element: withSuspense(FAQPage) },
      { path: 'terms', element: withSuspense(TermsPage) },
      { path: 'privacy', element: withSuspense(PrivacyPage) },
      { path: 'contact', element: withSuspense(ContactPage) },

      // Protected authenticated routes (home store, wallet, dashboard, merchant, admin, tracking)
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'home', element: withSuspense(StorePage) },
          { path: 'store', element: <Navigate to="/home" replace /> },
          { path: 'track-order', element: withSuspense(TrackOrderPage) },
          { path: 'wallet', element: withSuspense(WalletPage) },
          { path: 'merchant', element: withSuspense(MerchantPage) },
          { path: 'admin', element: withSuspense(AdminPage) },
          { path: 'accounts/dashboard', element: withSuspense(DashboardPage) },
        ],
      },

      // Legacy static .html route redirects
      { path: 'index.html', element: <Navigate to="/" replace /> },
      { path: 'pages/about.html', element: <Navigate to="/about" replace /> },
      { path: 'pages/faq.html', element: <Navigate to="/faq" replace /> },
      { path: 'pages/terms.html', element: <Navigate to="/terms" replace /> },
      { path: 'pages/privacy.html', element: <Navigate to="/privacy" replace /> },
      { path: 'pages/contact.html', element: <Navigate to="/contact" replace /> },
      { path: 'pages/track-order.html', element: <Navigate to="/track-order" replace /> },
      { path: 'pages/merchant.html', element: <Navigate to="/merchant" replace /> },
      { path: 'pages/wallet.html', element: <Navigate to="/wallet" replace /> },
      { path: 'pages/admin.html', element: <Navigate to="/admin" replace /> },
      { path: 'pages/accounts/dashboard.html', element: <Navigate to="/accounts/dashboard" replace /> },
      { path: '*', element: withSuspense(NotFoundPage) },
    ],
  },
  {
    path: '/accounts/login',
    element: (
      <GuestOnlyRoute>
        <ErrorBoundary>{withSuspense(LoginPage)}</ErrorBoundary>
      </GuestOnlyRoute>
    ),
  },
  {
    path: '/accounts/signup',
    element: (
      <GuestOnlyRoute>
        <ErrorBoundary>{withSuspense(SignupPage)}</ErrorBoundary>
      </GuestOnlyRoute>
    ),
  },
  {
    path: '/pages/accounts/login.html',
    element: <Navigate to="/accounts/login" replace />,
  },
  {
    path: '/pages/accounts/signup.html',
    element: <Navigate to="/accounts/signup" replace />,
  },
]);

export function AppRoutes() {
  return <RouterProvider router={router} />;
}
