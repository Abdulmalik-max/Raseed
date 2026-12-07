import { lazy, type ReactNode, Suspense } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { SkeletonLoader } from '@/components/common/SkeletonLoader';
import { useAuthStore } from '@/stores/useAuthStore';

const LandingPage = lazy(() => import('@/pages/LandingPage'));

/**
 * Blocks unauthenticated visitors from accessing protected app routes
 * (store home, wallet, dashboard, merchant portal, admin, order tracking).
 */
export function ProtectedRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/accounts/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

interface GuestOnlyRouteProps {
  children: ReactNode;
}

/**
 * Redirects already-authenticated users away from login/signup pages to the store home.
 */
export function GuestOnlyRoute({ children }: GuestOnlyRouteProps) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  return <>{children}</>;
}

/**
 * Root entry ("/"): shows the public Landing Page for guests and
 * forwards authenticated users directly to the protected store home ("/home").
 */
export function RootEntry() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  return (
    <Suspense fallback={<SkeletonLoader />}>
      <LandingPage />
    </Suspense>
  );
}
