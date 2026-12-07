import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Toast } from '@/components/common/Toast';
import { NoirBackdrop } from '@/components/layout/NoirBackdrop';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { cn } from '@/lib/utils';
import {
  type SignupFormInput,
  type SignupFormValues,
  SignupSchema,
  type UserRole,
} from '@/schemas';
import { useAuthStore } from '@/stores/useAuthStore';
import { useOrderStore } from '@/stores/useOrderStore';
import { useUiStore } from '@/stores/useUiStore';

const PHONE_PREFIXES = [
  { value: '+967', label: '+967 (اليمن)' },
  { value: '+966', label: '+966 (السعودية)' },
  { value: '+964', label: '+964 (العراق)' },
  { value: '+971', label: '+971 (الإمارات)' },
  { value: '+965', label: '+965 (الكويت)' },
  { value: '+974', label: '+974 (قطر)' },
  { value: '+968', label: '+968 (عُمان)' },
  { value: '+973', label: '+973 (البحرين)' },
  { value: '+1', label: '+1 (دولي)' },
];

interface AuthLocationState {
  from?: {
    pathname?: string;
    search?: string;
    hash?: string;
  };
}

export default function SignupPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const signup = useAuthStore((s) => s.signup);
  const showToast = useUiStore((s) => s.showToast);
  const updateProfile = useOrderStore((s) => s.updateProfile);
  const currentProfile = useOrderStore((s) => s.profile);

  const [role, setRole] = useState<UserRole>('user');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const locationState = location.state as AuthLocationState | null;
  const fromPath = locationState?.from?.pathname;
  const redirectTarget =
    fromPath && !fromPath.startsWith('/accounts/login') && !fromPath.startsWith('/accounts/signup')
      ? `${fromPath}${locationState?.from?.search || ''}${locationState?.from?.hash || ''}`
      : '/home';

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormInput, unknown, SignupFormValues>({
    resolver: zodResolver(SignupSchema),
    defaultValues: {
      role: 'user',
      firstName: '',
      lastName: '',
      email: '',
      phonePrefix: '+967',
      phone: '',
      password: '',
      passwordConfirm: '',
      agreeTerms: true,
    },
  });

  const handleRoleSwitch = (nextRole: UserRole) => {
    setRole(nextRole);
    setValue('role', nextRole);
  };

  const onSubmit = async (data: SignupFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const fullName = `${data.firstName} ${data.lastName}`.trim();
    const fullPhone = `${data.phonePrefix}${data.phone}`;

    updateProfile({
      ...currentProfile,
      name: fullName,
      email: data.email,
      phone: fullPhone,
    });
    signup({
      name: fullName,
      email: data.email,
      phone: fullPhone,
      role: data.role,
    });
    showToast('تم إنشاء الحساب بنجاح.');
    navigate(redirectTarget, { replace: true });
  };

  return (
    <div
      className="d-grid min-vh-100 px-3 py-4 position-relative"
      style={{ placeItems: 'center' }}
    >
      <NoirBackdrop />
      <main className="auth-card wide" style={{ zIndex: 10 }}>
        <ThemeToggle className="position-absolute top-0 end-0 m-3" />

        <div className="d-flex justify-content-center mb-3">
          <Link to="/" title="رصيد | RASEED">
            <BrandLogo />
          </Link>
        </div>

        <h1 className="text-center fw-bold mb-1" style={{ fontSize: '1.32rem' }}>
          إنشاء حساب جديد
        </h1>
        <p className="text-center text-muted mb-3" style={{ fontSize: '0.85rem' }}>
          سجّل الآن للاستفادة من الشحن المباشر وسجل العمليات
        </p>

        <div className="role-switch" role="group" aria-label="نوع الحساب">
          <button
            type="button"
            className={cn('role-btn', role === 'user' && 'active')}
            onClick={() => handleRoleSwitch('user')}
          >
            حساب عميل شخصي
          </button>
          <button
            type="button"
            className={cn('role-btn', role === 'merchant' && 'active')}
            onClick={() => handleRoleSwitch('merchant')}
          >
            حساب تاجر / موزع
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="row g-3">
            <div className="col-12 col-sm-6">
              <label htmlFor="firstNameInput" className="form-label">
                الاسم الأول
              </label>
              <input
                id="firstNameInput"
                type="text"
                autoComplete="given-name"
                className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                placeholder="الاسم الأول"
                {...register('firstName')}
              />
              {errors.firstName && (
                <div className="invalid-feedback">⚠ {errors.firstName.message}</div>
              )}
            </div>

            <div className="col-12 col-sm-6">
              <label htmlFor="lastNameInput" className="form-label">
                الاسم الأخير
              </label>
              <input
                id="lastNameInput"
                type="text"
                autoComplete="family-name"
                className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                placeholder="الاسم الأخير"
                {...register('lastName')}
              />
              {errors.lastName && (
                <div className="invalid-feedback">⚠ {errors.lastName.message}</div>
              )}
            </div>

            <div className="col-12">
              <label htmlFor="signupEmailInput" className="form-label">
                البريد الإلكتروني
              </label>
              <div className="position-relative">
                <Mail
                  size={17}
                  className="position-absolute top-50 translate-middle-y text-muted"
                  style={{ insetInlineStart: '0.85rem', pointerEvents: 'none' }}
                  aria-hidden="true"
                />
                <input
                  id="signupEmailInput"
                  type="email"
                  dir="ltr"
                  autoComplete="email"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  style={{ paddingInlineStart: '2.5rem' }}
                  placeholder="name@example.com"
                  {...register('email')}
                />
                {errors.email && (
                  <div className="invalid-feedback">⚠ {errors.email.message}</div>
                )}
              </div>
            </div>

            <div className="col-12">
              <label htmlFor="phoneNumberInput" className="form-label">
                رقم الهاتف أو الواتساب
              </label>
              <div className="d-flex gap-2">
                <select
                  aria-label="مقدمة الدولة"
                  className="form-select flex-shrink-0"
                  style={{ width: '120px' }}
                  {...register('phonePrefix')}
                >
                  {PHONE_PREFIXES.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
                <div className="flex-grow-1">
                  <input
                    id="phoneNumberInput"
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                    placeholder="7XXXXXXXX أو 05XXXXXXXX"
                    {...register('phone')}
                  />
                  {errors.phone && (
                    <div className="invalid-feedback">⚠ {errors.phone.message}</div>
                  )}
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6">
              <label htmlFor="signupPasswordInput" className="form-label">
                كلمة المرور
              </label>
              <div className="position-relative">
                <Lock
                  size={17}
                  className="position-absolute top-50 translate-middle-y text-muted"
                  style={{ insetInlineStart: '0.85rem', pointerEvents: 'none' }}
                  aria-hidden="true"
                />
                <input
                  id="signupPasswordInput"
                  type={showPass ? 'text' : 'password'}
                  dir="ltr"
                  autoComplete="new-password"
                  className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                  style={{ paddingInlineStart: '2.5rem', paddingInlineEnd: '2.5rem' }}
                  placeholder="••••••••"
                  {...register('password')}
                />
                <button
                  type="button"
                  className="border-0 bg-transparent text-muted position-absolute top-50 translate-middle-y p-1"
                  style={{ insetInlineEnd: '0.65rem' }}
                  onClick={() => setShowPass((p) => !p)}
                  aria-label={showPass ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                >
                  {showPass ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
                </button>
                {errors.password && (
                  <div className="invalid-feedback">⚠ {errors.password.message}</div>
                )}
              </div>
            </div>

            <div className="col-12 col-sm-6">
              <label htmlFor="passwordConfirmInput" className="form-label">
                تأكيد كلمة المرور
              </label>
              <div className="position-relative">
                <ShieldCheck
                  size={17}
                  className="position-absolute top-50 translate-middle-y text-muted"
                  style={{ insetInlineStart: '0.85rem', pointerEvents: 'none' }}
                  aria-hidden="true"
                />
                <input
                  id="passwordConfirmInput"
                  type={showConfirm ? 'text' : 'password'}
                  dir="ltr"
                  autoComplete="new-password"
                  className={`form-control ${errors.passwordConfirm ? 'is-invalid' : ''}`}
                  style={{ paddingInlineStart: '2.5rem', paddingInlineEnd: '2.5rem' }}
                  placeholder="••••••••"
                  {...register('passwordConfirm')}
                />
                <button
                  type="button"
                  className="border-0 bg-transparent text-muted position-absolute top-50 translate-middle-y p-1"
                  style={{ insetInlineEnd: '0.65rem' }}
                  onClick={() => setShowConfirm((p) => !p)}
                  aria-label={showConfirm ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                >
                  {showConfirm ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
                </button>
                {errors.passwordConfirm && (
                  <div className="invalid-feedback">⚠ {errors.passwordConfirm.message}</div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-3 form-check">
            <input
              id="agreeTerms"
              type="checkbox"
              className={`form-check-input ${errors.agreeTerms ? 'is-invalid' : ''}`}
              {...register('agreeTerms')}
            />
            <label
              htmlFor="agreeTerms"
              className="form-check-label text-secondary"
              style={{ fontSize: '0.8rem', cursor: 'pointer' }}
            >
              أوافق على{' '}
              <Link to="/terms" target="_blank" className="fw-semibold">
                شروط الخدمة وسياسة الضمان
              </Link>{' '}
              و
              <Link to="/privacy" target="_blank" className="fw-semibold">
                سياسة الخصوصية
              </Link>
              .
            </label>
            {errors.agreeTerms && (
              <div className="invalid-feedback d-block">⚠ {errors.agreeTerms.message}</div>
            )}
          </div>

          <button type="submit" className="btn btn-brand w-100 mt-3" disabled={isSubmitting}>
            {isSubmitting ? 'جاري إنشاء الحساب...' : 'إنشاء الحساب'}
          </button>

          <div className="d-flex align-items-center gap-2 text-muted small my-3">
            <span className="flex-grow-1 border-top" style={{ borderColor: 'var(--border)' }} />
            <span>أو</span>
            <span className="flex-grow-1 border-top" style={{ borderColor: 'var(--border)' }} />
          </div>

          <p className="text-center text-secondary mb-2" style={{ fontSize: '0.82rem' }}>
            لديك حساب بالفعل؟{' '}
            <Link to="/accounts/login" className="fw-semibold">
              تسجيل الدخول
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
