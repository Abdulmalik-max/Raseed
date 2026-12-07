import {
  Headphones,
  HelpCircle,
  Home,
  Info,
  LogIn,
  LogOut,
  Menu,
  Package,
  Plus,
  Search,
  Store,
  Truck,
  UserPlus,
  Wallet,
  X,
} from 'lucide-react';
import { type ChangeEvent, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { CURRENCY_OPTIONS } from '@/data/exchange-rates';
import { useCurrency } from '@/hooks/useCurrency';
import type { DisplayCurrency } from '@/schemas';
import { useAuthStore } from '@/stores/useAuthStore';
import { useOrderStore } from '@/stores/useOrderStore';
import { useUiStore } from '@/stores/useUiStore';
import { useWalletStore } from '@/stores/useWalletStore';

export function Header() {
  const { currency, setCurrency, fmt } = useCurrency();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const balance = useWalletStore((s) => s.balance);
  const ordersCount = useOrderStore((s) => s.orders.length);

  const searchQuery = useUiStore((s) => s.searchQuery);
  const setSearchQuery = useUiStore((s) => s.setSearchQuery);
  const openModal = useUiStore((s) => s.openModal);
  const closeModal = useUiStore((s) => s.closeModal);
  const showToast = useUiStore((s) => s.showToast);
  const setMobileDrawerOpen = useUiStore((s) => s.setMobileDrawerOpen);

  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isAuthenticated) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName;
      if (
        e.key === '/' &&
        (!activeTag || !['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag))
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAuthenticated]);

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (isAuthenticated && location.pathname !== '/home' && val.trim().length > 0) {
      navigate('/home');
    }
  };

  const handleLogout = () => {
    closeModal();
    setSearchQuery('');
    logout();
    showToast('تم تسجيل الخروج بنجاح');
    navigate('/');
  };

  const firstName = user?.name ? String(user.name).trim().split(/\s+/)[0] : 'حسابي';
  const avatarInitial = firstName.charAt(0).toUpperCase();

  return (
    <header className="app-header sticky-top">
      <div className="container-xxl">
        <div className="header-main-bar">
          <div className="d-flex align-items-center gap-3 min-w-0">
            <Link
              to={isAuthenticated ? '/home' : '/'}
              className="header-brand"
              title="رصيد | RASEED — الرئيسية"
            >
              <BrandLogo />
            </Link>

            {isAuthenticated ? (
              <nav className="header-nav" aria-label="التنقل الرئيسي">
                <NavLink to="/home" end className="header-nav-link">
                  <Store size={14} aria-hidden="true" />
                  <span>المتجر</span>
                </NavLink>
                <NavLink to="/track-order" className="header-nav-link">
                  <Truck size={14} aria-hidden="true" />
                  <span>تتبع الطلب</span>
                </NavLink>
                <NavLink to="/wallet" className="header-nav-link">
                  <Wallet size={14} aria-hidden="true" />
                  <span>المحفظة</span>
                </NavLink>
                <NavLink to="/merchant" className="header-nav-link d-none d-xl-inline-flex">
                  <Package size={14} aria-hidden="true" />
                  <span>التجار</span>
                </NavLink>
                <NavLink to="/faq" className="header-nav-link d-none d-xxl-inline-flex">
                  <HelpCircle size={14} aria-hidden="true" />
                  <span>الأسئلة</span>
                </NavLink>
                <NavLink to="/contact" className="header-nav-link d-none d-xxl-inline-flex">
                  <Headphones size={14} aria-hidden="true" />
                  <span>الدعم</span>
                </NavLink>
              </nav>
            ) : (
              <nav className="header-nav" aria-label="التنقل العام">
                <NavLink to="/" end className="header-nav-link">
                  <Home size={14} aria-hidden="true" />
                  <span>الرئيسية</span>
                </NavLink>
                <NavLink to="/about" className="header-nav-link">
                  <Info size={14} aria-hidden="true" />
                  <span>عن رصيد</span>
                </NavLink>
                <NavLink to="/faq" className="header-nav-link">
                  <HelpCircle size={14} aria-hidden="true" />
                  <span>الأسئلة الشائعة</span>
                </NavLink>
                <NavLink to="/contact" className="header-nav-link">
                  <Headphones size={14} aria-hidden="true" />
                  <span>الدعم الفني</span>
                </NavLink>
              </nav>
            )}
          </div>

          {isAuthenticated && (
            <div className="header-search-box d-none d-xl-flex">
              <Search size={15} className="search-icon" aria-hidden="true" />
              <input
                ref={searchRef}
                type="text"
                className="form-control header-search-input"
                placeholder="ابحث عن لعبة، بطاقة، أو اشتراك..."
                aria-label="ابحث عن لعبة، بطاقة، أو اشتراك"
                value={searchQuery}
                onChange={handleSearchChange}
                autoComplete="off"
              />
              {searchQuery.trim().length > 0 ? (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="مسح البحث"
                  onClick={() => setSearchQuery('')}
                >
                  <X size={13} aria-hidden="true" />
                </button>
              ) : (
                <kbd className="search-kbd" aria-hidden="true">
                  /
                </kbd>
              )}
            </div>
          )}

          <div className="header-actions">
            {isAuthenticated ? (
              <>
                <select
                  className="form-select form-select-sm header-currency d-none d-sm-block"
                  aria-label="العملة"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as DisplayCurrency)}
                >
                  {CURRENCY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  className="header-wallet-btn"
                  title="رصيد المحفظة وشحن الرصيد"
                  onClick={() => openModal('wallet')}
                  aria-live="polite"
                >
                  <span className="wallet-plus-badge" aria-hidden="true">
                    <Plus size={12} strokeWidth={2.7} />
                  </span>
                  <span dir="ltr">{fmt(balance)}</span>
                </button>

                <button
                  type="button"
                  className="icon-btn d-none d-md-inline-flex"
                  title="سجل الطلبات"
                  onClick={() => openModal('orders')}
                >
                  <Package size={14} aria-hidden="true" />
                  <span>طلباتي</span>
                  <span className="count-badge">{ordersCount}</span>
                </button>

                <ThemeToggle />

                <Link
                  to="/accounts/dashboard"
                  className="header-user-pill d-none d-sm-inline-flex"
                  title="لوحة التحكم وحسابي"
                >
                  <span className="header-user-avatar" aria-hidden="true">
                    {avatarInitial}
                  </span>
                  <span className="text-truncate" style={{ maxWidth: '88px' }}>
                    {firstName}
                  </span>
                </Link>

                <button
                  type="button"
                  className="icon-btn header-logout-btn d-none d-md-inline-flex"
                  title="تسجيل الخروج"
                  aria-label="تسجيل الخروج"
                  onClick={handleLogout}
                >
                  <LogOut size={15} aria-hidden="true" />
                </button>
              </>
            ) : (
              <>
                <ThemeToggle />

                <Link to="/accounts/login" className="btn btn-ghost btn-sm d-none d-sm-inline-flex">
                  <LogIn size={14} aria-hidden="true" />
                  <span>دخول</span>
                </Link>
                <Link
                  to="/accounts/signup"
                  className="btn-noir-access d-none d-sm-inline-flex"
                >
                  <span className="btn-noir-access-ring" aria-hidden="true" />
                  <span className="btn-noir-access-bg" aria-hidden="true" />
                  <span className="btn-noir-access-label">
                    <UserPlus size={13} aria-hidden="true" />
                    <span>إنشاء حساب</span>
                  </span>
                </Link>
              </>
            )}

            <button
              type="button"
              className="btn-mobile-menu"
              aria-label="فتح القائمة"
              onClick={() => setMobileDrawerOpen(true)}
            >
              <Menu size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
