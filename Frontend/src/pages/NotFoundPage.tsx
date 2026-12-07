import { Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/useAuthStore';

export default function NotFoundPage() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <div className="d-flex align-items-center justify-content-center py-5">
      <div className="text-center py-4" style={{ maxWidth: '520px' }}>
        <span
          className="font-monospace fw-bold text-brand-light d-block mb-3"
          style={{ fontSize: '4.5rem', lineHeight: 1 }}
          dir="ltr"
        >
          404
        </span>
        <h1 className="hero-heading" style={{ fontSize: '1.5rem' }}>
          الصفحة المطلوبة غير موجودة
        </h1>
        <p className="text-secondary mb-4" style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
          ربما تم نقل الصفحة أو تغيير الرابط أو أن العنوان الذي كتبته غير صحيح. يمكنك العودة إلى{' '}
          {isAuthenticated ? 'المتجر' : 'الصفحة الرئيسية'} أو استخدام الروابط أدناه.
        </p>

        <div className="d-flex gap-2 justify-content-center flex-wrap">
          <Link to={isAuthenticated ? '/home' : '/'} className="btn btn-brand px-4">
            {isAuthenticated ? 'العودة للمتجر الرئيسي' : 'العودة للصفحة الرئيسية'}
          </Link>
          {isAuthenticated ? (
            <Link to="/track-order" className="btn btn-ghost px-4">
              استعلام عن طلب
            </Link>
          ) : (
            <Link to="/accounts/login" className="btn btn-ghost px-4">
              تسجيل الدخول
            </Link>
          )}
          <Link to="/contact" className="btn btn-ghost px-4">
            الدعم الفني
          </Link>
        </div>
      </div>
    </div>
  );
}
