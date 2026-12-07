import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Lock, ShieldAlert, User } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Toast } from '@/components/common/Toast';
import { NoirBackdrop } from '@/components/layout/NoirBackdrop';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { buildWhatsappUrl } from '@/lib/utils';
import { type LoginFormValues, LoginSchema } from '@/schemas';
import { useAuthStore } from '@/stores/useAuthStore';
import { useCurrencyStore } from '@/stores/useCurrencyStore';
import { useOrderStore } from '@/stores/useOrderStore';
import { useUiStore } from '@/stores/useUiStore';

interface RedirectFromState {
  pathname?: string;
  search?: string;
  hash?: string;
}

interface AuthLocationState {
  from?: RedirectFromState;
}

function resolveRedirectTarget(fromState?: RedirectFromState): string {
  if (!fromState?.pathname) return '/home';
  if (
    fromState.pathname.startsWith('/accounts/login') ||
    fromState.pathname.startsWith('/accounts/signup')
  ) {
    return '/home';
  }
  return `${fromState.pathname}${fromState.search || ''}${fromState.hash || ''}`;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((s) => s.login);
  const profile = useOrderStore((s) => s.profile);
  const updateProfile = useOrderStore((s) => s.updateProfile);
  const whatsapp = useCurrencyStore((s) => s.whatsapp);
  const showToast = useUiStore((s) => s.showToast);
  const [showPass, setShowPass] = useState(false);

  const locationState = location.state as AuthLocationState | null;
  const redirectedFrom = locationState?.from;
  const redirectTarget = resolveRedirectTarget(redirectedFrom);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: '', password: '', rememberMe: true },
  });

  const onSubmit = async (data: LoginFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 400));

    const identifier = data.email.trim();
    const inferredName =
      profile?.name && profile.name !== 'عميل رصيد'
        ? profile.name
        : identifier.includes('@')
          ? identifier.split('@')[0]
          : 'عميل رصيد';

    login({
      identifier,
      name: inferredName,
      phone: profile?.phone || (!identifier.includes('@') ? identifier : ''),
      role: 'user',
    });

    updateProfile({
      ...profile,
      name: inferredName,
      email: identifier.includes('@') ? identifier : profile?.email || '',
      phone: !identifier.includes('@') ? identifier : profile?.phone || '',
    });

    showToast('تم تسجيل الدخول بنجاح');
    navigate(redirectTarget, { replace: true });
  };

  return (
    <div
      className="d-grid min-vh-100 px-3 py-4 position-relative"
      style={{ placeItems: 'center' }}
    >
      <NoirBackdrop />
      <main className="auth-card" style={{ zIndex: 10 }}>
        <ThemeToggle className="position-absolute top-0 end-0 m-3" />

        <div className="d-flex justify-content-center mb-3">
          <Link to="/" title="رصيد | RASEED">
            <BrandLogo />
          </Link>
        </div>

        <h1 className="text-center fw-bold mb-1" style={{ fontSize: '1.32rem' }}>
          تسجيل الدخول
        </h1>
        <p className="text-center text-muted mb-3" style={{ fontSize: '0.85rem' }}>
          سجّل الدخول للوصول إلى المتجر ومحفظتك وسجل طلباتك
        </p>

        {redirectedFrom && (
          <div
            role="status"
            className="d-flex align-items-center gap-2 p-2 px-3 rounded-2 mb-3 small fw-semibold"
            style={{
              background: 'var(--brand-soft)',
              border: '1px solid var(--brand-border)',
              color: 'var(--brand-light)',
            }}
          >
            <ShieldAlert size={16} className="flex-shrink-0" aria-hidden="true" />
            <span>يرجى تسجيل الدخول أولاً للوصول إلى المتجر وصفحات الحساب.</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="emailInput" className="form-label">
              البريد الإلكتروني أو رقم الهاتف
            </label>
            <div className="position-relative">
              <User
                size={17}
                className="position-absolute top-50 translate-middle-y text-muted"
                style={{ insetInlineStart: '0.85rem', pointerEvents: 'none' }}
                aria-hidden="true"
              />
              <input
                id="emailInput"
                type="text"
                dir="ltr"
                autoComplete="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                style={{ paddingInlineStart: '2.5rem' }}
                placeholder="name@example.com أو 05XXXXXXXX"
                {...register('email')}
              />
              {errors.email && (
                <div className="invalid-feedback">⚠ {errors.email.message}</div>
              )}
            </div>
          </div>

          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <label htmlFor="passwordInput" className="form-label mb-0">
                كلمة المرور
              </label>
              <a
                href={buildWhatsappUrl(whatsapp, 'مرحباً، نسيت كلمة مرور حسابي')}
                target="_blank"
                rel="noopener noreferrer"
                className="fw-semibold"
                style={{ fontSize: '0.78rem' }}
              >
                نسيت كلمة المرور؟
              </a>
            </div>
            <div className="position-relative">
              <Lock
                size={17}
                className="position-absolute top-50 translate-middle-y text-muted"
                style={{ insetInlineStart: '0.85rem', pointerEvents: 'none' }}
                aria-hidden="true"
              />
              <input
                id="passwordInput"
                type={showPass ? 'text' : 'password'}
                dir="ltr"
                autoComplete="current-password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                style={{ paddingInlineStart: '2.5rem', paddingInlineEnd: '2.5rem' }}
                placeholder="••••••••"
                {...register('password')}
              />
              <button
                type="button"
                className="border-0 bg-transparent text-muted position-absolute top-50 translate-middle-y p-1"
                style={{ insetInlineEnd: '0.65rem' }}
                onClick={() => setShowPass((prev) => !prev)}
                aria-label={showPass ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
              >
                {showPass ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
              </button>
              {errors.password && (
                <div className="invalid-feedback">⚠ {errors.password.message}</div>
              )}
            </div>
          </div>

          <div className="form-check mb-4">
            <input
              id="rememberMe"
              type="checkbox"
              className="form-check-input"
              {...register('rememberMe')}
            />
            <label
              htmlFor="rememberMe"
              className="form-check-label text-secondary"
              style={{ fontSize: '0.8rem', cursor: 'pointer' }}
            >
              تذكر تسجيل الدخول
            </label>
          </div>

          <button type="submit" className="btn btn-brand w-100" disabled={isSubmitting}>
            {isSubmitting ? 'جاري التحقق...' : 'تسجيل الدخول'}
          </button>

          <div className="d-flex align-items-center gap-2 text-muted small my-3">
            <span className="flex-grow-1 border-top" style={{ borderColor: 'var(--border)' }} />
            <span>أو</span>
            <span className="flex-grow-1 border-top" style={{ borderColor: 'var(--border)' }} />
          </div>

          <p className="text-center text-secondary mb-2" style={{ fontSize: '0.82rem' }}>
            ليس لديك حساب بعد؟{' '}
            <Link to="/accounts/signup" state={location.state} className="fw-semibold">
              إنشاء حساب جديد
            </Link>
          </p>

          <p className="text-center mb-0">
            <Link to="/" className="fw-semibold" style={{ fontSize: '0.82rem' }}>
              ← العودة إلى الصفحة الرئيسية
            </Link>
          </p>
        </form>
      </main>
      <Toast />
    </div>
  );
}
