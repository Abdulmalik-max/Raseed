import {
  FileText,
  HelpCircle,
  Home,
  Info,
  Lock,
  LogOut,
  Package,
  Phone,
  Search,
  Settings,
  Shield,
  Store,
  User,
  Wallet,
} from 'lucide-react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useCurrency } from '@/hooks/useCurrency';
import { useAuthStore } from '@/stores/useAuthStore';
import { useOrderStore } from '@/stores/useOrderStore';
import { useUiStore } from '@/stores/useUiStore';
import { useWalletStore } from '@/stores/useWalletStore';

export function MobileDrawer() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const show = useUiStore((s) => s.mobileDrawerOpen);
  const setOpen = useUiStore((s) => s.setMobileDrawerOpen);
  const openModal = useUiStore((s) => s.openModal);
  const closeModal = useUiStore((s) => s.closeModal);
  const setSearchQuery = useUiStore((s) => s.setSearchQuery);
  const showToast = useUiStore((s) => s.showToast);

  const balance = useWalletStore((s) => s.balance);
  const ordersCount = useOrderStore((s) => s.orders.length);
  const { fmt } = useCurrency();

  const close = () => setOpen(false);

  const handleLogout = () => {
    close();
    closeModal();
    setSearchQuery('');
    logout();
    showToast('تم تسجيل الخروج بنجاح');
    navigate('/');
  };

  return (
    <Offcanvas
      show={show}
      onHide={close}
      placement="start"
      aria-label="القائمة الجانبية"
      style={{
        backgroundColor: 'var(--surface)',
        color: 'var(--text)',
        borderColor: 'var(--border)',
        width: '300px',
      }}
    >
      <Offcanvas.Header
        closeButton
        className="border-bottom"
        style={{ borderColor: 'var(--border)' }}
      >
        <Offcanvas.Title>
          <Link to={isAuthenticated ? '/home' : '/'} onClick={close}>
            <BrandLogo size="sm" />
          </Link>
        </Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body className="d-flex flex-column gap-3">
        {isAuthenticated ? (
          <>
            <div
              className="d-flex align-items-center justify-content-between p-3 rounded-3 border"
              style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
            >
              <div className="d-flex flex-column">
                <span className="small fw-semibold text-muted" style={{ fontSize: '0.72rem' }}>
                  رصيد {user?.name || 'محفظتك'}:
                </span>
                <strong dir="ltr" className="text-brand-light font-monospace fs-6">
                  {fmt(balance)}
                </strong>
              </div>
              <button
                type="button"
                className="btn btn-brand btn-sm"
                onClick={() => {
                  close();
                  openModal('wallet');
                }}
              >
                شحن الرصيد
              </button>
            </div>

            <nav className="d-flex flex-column gap-1" aria-label="تنقل الجوال">
              <div className="small fw-bold text-muted px-2 pt-1" style={{ fontSize: '0.72rem' }}>
                التنقل السريع
              </div>
              <NavLink
                to="/home"
                end
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <Home size={16} aria-hidden="true" />
                <span>الرئيسية والمتجر</span>
              </NavLink>
              <NavLink
                to="/accounts/dashboard"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <User size={16} aria-hidden="true" />
                <span>لوحة التحكم وحسابي</span>
              </NavLink>
              <NavLink
                to="/wallet"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <Wallet size={16} aria-hidden="true" />
                <span>كشف حساب المحفظة</span>
              </NavLink>
              <NavLink
                to="/merchant"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <Store size={16} aria-hidden="true" />
                <span>بوابة التجار والموزعين</span>
              </NavLink>
              <NavLink
                to="/track-order"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <Search size={16} aria-hidden="true" />
                <span>استعلام وتتبع الطلب</span>
              </NavLink>
              <button
                type="button"
                className="header-nav-link d-flex align-items-center gap-2 py-2 border-0 bg-transparent text-start w-100"
                onClick={() => {
                  close();
                  openModal('orders');
                }}
              >
                <Package size={16} aria-hidden="true" />
                <span>سجل طلباتي</span>
                <span className="count-badge ms-auto">{ordersCount}</span>
              </button>

              <div className="small fw-bold text-muted px-2 pt-3" style={{ fontSize: '0.72rem' }}>
                المعلومات والسياسات
              </div>
              <NavLink
                to="/about"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <Info size={16} aria-hidden="true" />
                <span>عن المتجر</span>
              </NavLink>
              <NavLink
                to="/faq"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <HelpCircle size={16} aria-hidden="true" />
                <span>الأسئلة الشائعة</span>
              </NavLink>
              <NavLink
                to="/terms"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <FileText size={16} aria-hidden="true" />
                <span>الشروط والضمان 100%</span>
              </NavLink>
              <NavLink
                to="/privacy"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <Shield size={16} aria-hidden="true" />
                <span>سياسة الخصوصية</span>
              </NavLink>
              <NavLink
                to="/contact"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <Phone size={16} aria-hidden="true" />
                <span>الدعم الفني المباشر</span>
              </NavLink>
              <NavLink
                to="/admin"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <Settings size={16} aria-hidden="true" />
                <span>أسعار الصرف والإدارة</span>
              </NavLink>
            </nav>

            <div
              className="mt-auto pt-3 border-top d-flex flex-column gap-2"
              style={{ borderColor: 'var(--border)' }}
            >
              <button
                type="button"
                className="btn btn-ghost w-100 d-flex align-items-center justify-content-center gap-2"
                onClick={handleLogout}
              >
                <LogOut size={16} aria-hidden="true" />
                <span>تسجيل الخروج</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div
              className="p-3 rounded-3 border d-flex flex-column gap-2"
              style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
            >
              <div className="d-flex align-items-center gap-2 text-brand-light fw-bold small">
                <Lock size={15} aria-hidden="true" />
                <span>وصول خاص للأعضاء</span>
              </div>
              <p className="text-secondary mb-0" style={{ fontSize: '0.8rem', lineHeight: 1.6 }}>
                سجّل الدخول أو أنشئ حساباً جديداً للوصول إلى المتجر، شحن الألعاب، وإدارة المحفظة.
              </p>
            </div>

            <nav className="d-flex flex-column gap-1" aria-label="تنقل الزوار">
              <div className="small fw-bold text-muted px-2 pt-1" style={{ fontSize: '0.72rem' }}>
                التنقل العام
              </div>
              <NavLink
                to="/"
                end
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <Home size={16} aria-hidden="true" />
                <span>الصفحة الرئيسية</span>
              </NavLink>
              <NavLink
                to="/about"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <Info size={16} aria-hidden="true" />
                <span>عن منصة رصيد</span>
              </NavLink>
              <NavLink
                to="/faq"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <HelpCircle size={16} aria-hidden="true" />
                <span>الأسئلة الشائعة</span>
              </NavLink>
              <NavLink
                to="/terms"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <FileText size={16} aria-hidden="true" />
                <span>الشروط والضمان 100%</span>
              </NavLink>
              <NavLink
                to="/privacy"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <Shield size={16} aria-hidden="true" />
                <span>سياسة الخصوصية</span>
              </NavLink>
              <NavLink
                to="/contact"
                className="header-nav-link d-flex align-items-center gap-2 py-2"
                onClick={close}
              >
                <Phone size={16} aria-hidden="true" />
                <span>الدعم الفني المباشر</span>
              </NavLink>
            </nav>

            <div
              className="mt-auto pt-3 border-top d-flex flex-column gap-2"
              style={{ borderColor: 'var(--border)' }}
            >
              <Link to="/accounts/login" className="btn btn-ghost w-100" onClick={close}>
                تسجيل الدخول
              </Link>
              <Link to="/accounts/signup" className="btn btn-brand w-100" onClick={close}>
                إنشاء حساب جديد
              </Link>
            </div>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
}
