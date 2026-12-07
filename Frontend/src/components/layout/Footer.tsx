import { ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { PAYMENT_LIST } from '@/data/payment-methods';
import { useAuthStore } from '@/stores/useAuthStore';

export function Footer() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="app-footer">
      <div className="container-xxl">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to={isAuthenticated ? '/home' : '/'} className="header-brand">
              <BrandLogo forceDarkSurface />
            </Link>
            <p className="footer-desc">
              منصة شحن فوري للألعاب والبطاقات الرقمية والاشتراكات لليمن والسعودية والعراق ودول الخليج.
            </p>
          </div>

          {isAuthenticated ? (
            <div>
              <h4 className="footer-title">المتجر</h4>
              <ul className="footer-list">
                <li><Link to="/home#sec-games">الألعاب</Link></li>
                <li><Link to="/home#sec-cards">البطاقات الرقمية</Link></li>
                <li><Link to="/home#sec-services">الاشتراكات والخدمات</Link></li>
                <li><Link to="/wallet">كشف المحفظة</Link></li>
                <li><Link to="/track-order">تتبع الطلب</Link></li>
              </ul>
            </div>
          ) : (
            <div>
              <h4 className="footer-title">ابدأ مع رصيد</h4>
              <ul className="footer-list">
                <li><a href="/#features">المميزات والخدمات</a></li>
                <li><a href="/#catalog-preview">أقسام المتجر</a></li>
                <li><a href="/#payments">وسائل الدفع المحلية</a></li>
                <li><Link to="/accounts/login">تسجيل الدخول</Link></li>
                <li><Link to="/accounts/signup">إنشاء حساب جديد</Link></li>
              </ul>
            </div>
          )}

          <div>
            <h4 className="footer-title">المساعدة</h4>
            <ul className="footer-list">
              <li><Link to="/about">عن المتجر</Link></li>
              <li><Link to="/faq">الأسئلة الشائعة</Link></li>
              <li><Link to="/terms">الشروط والضمان</Link></li>
              <li><Link to="/privacy">سياسة الخصوصية</Link></li>
              <li><Link to="/contact">تواصل معنا</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">وسائل الدفع</h4>
            <div className="footer-payments">
              {PAYMENT_LIST.map((m) => (
                <img
                  key={m.id}
                  src={m.image}
                  alt={m.iconText}
                  title={m.name}
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="footer-watermark" aria-hidden="true">
          <span className="noir-text-stroke">RASEED</span>
        </div>

        <div className="footer-bottom">
          <span>© 2026 رصيد (RASEED). جميع الحقوق محفوظة.</span>
          <button
            type="button"
            className="btn-back-top"
            onClick={scrollToTop}
            aria-label="العودة للأعلى"
          >
            <span>الأعلى</span>
            <ChevronUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
