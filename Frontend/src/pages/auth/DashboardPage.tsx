import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useMemo, useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import { CURRENCY_OPTIONS } from '@/data/exchange-rates';
import { useCurrency } from '@/hooks/useCurrency';
import { cn } from '@/lib/utils';
import {
  type DisplayCurrency,
  type Order,
  type ProfileSettingsFormValues,
  ProfileSettingsSchema,
  type SavedIdFormValues,
  SavedIdSchema,
} from '@/schemas';
import { useAuthStore } from '@/stores/useAuthStore';
import { useOrderStore } from '@/stores/useOrderStore';
import { useUiStore } from '@/stores/useUiStore';
import { useWalletStore } from '@/stores/useWalletStore';

const SAVED_GAME_OPTIONS = [
  'PUBG Mobile',
  'Free Fire',
  'Call of Duty Mobile',
  'Yalla Ludo',
  'Jawaker',
  'Mobile Legends',
  'Roblox Robux',
  'eFootball PES',
  'TikTok Coins',
  'Bigo Live Diamonds',
  'Telegram',
  'أخرى',
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const { currency, setCurrency, fmt } = useCurrency();
  const logout = useAuthStore((s) => s.logout);
  const balance = useWalletStore((s) => s.balance);
  const orders = useOrderStore((s) => s.orders);
  const savedPlayerIds = useOrderStore((s) => s.savedPlayerIds);
  const profile = useOrderStore((s) => s.profile);
  const addSavedId = useOrderStore((s) => s.addSavedId);
  const removeSavedId = useOrderStore((s) => s.removeSavedId);
  const updateProfile = useOrderStore((s) => s.updateProfile);
  const showToast = useUiStore((s) => s.showToast);
  const closeModal = useUiStore((s) => s.closeModal);

  const [orderSearch, setOrderSearch] = useState('');
  const [walletFilter, setWalletFilter] = useState<'all' | 'in' | 'out'>('all');

  const {
    register: regSavedId,
    handleSubmit: handleSavedIdSubmit,
    reset: resetSavedId,
    formState: { errors: savedIdErrors },
  } = useForm<SavedIdFormValues>({
    resolver: zodResolver(SavedIdSchema),
    defaultValues: { game: 'PUBG Mobile', playerId: '', label: '' },
  });

  const {
    register: regProfile,
    handleSubmit: handleProfileSubmit,
    reset: resetProfile,
    formState: { errors: profileErrors },
  } = useForm<ProfileSettingsFormValues>({
    resolver: zodResolver(ProfileSettingsSchema),
    defaultValues: {
      name: profile.name || 'عميل رصيد',
      phone: profile.phone || '',
      email: profile.email || '',
      currency: profile.currency || 'SAR',
    },
  });

  useEffect(() => {
    resetProfile({
      name: profile.name || 'عميل رصيد',
      phone: profile.phone || '',
      email: profile.email || '',
      currency: profile.currency || 'SAR',
    });
  }, [profile, resetProfile]);

  const isDepositOrder = (o: Order) =>
    String(o.orderNum || '').startsWith('#DEP') || String(o.appName || '').includes('شحن محفظة');

  const deposits = useMemo(() => orders.filter(isDepositOrder), [orders]);
  const purchases = useMemo(() => orders.filter((o) => !isDepositOrder(o)), [orders]);

  const filteredPurchases = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    if (!q) return purchases;
    return purchases.filter((o) =>
      `${o.orderNum} ${o.appName} ${o.pkgName} ${o.playerId} ${o.payMethod}`
        .toLowerCase()
        .includes(q)
    );
  }, [purchases, orderSearch]);

  const walletLedgerOrders = useMemo(
    () =>
      orders.filter((o) => {
        const dep = isDepositOrder(o);
        const isWalletPay = String(o.payMethod || '').includes('المحفظة');
        if (walletFilter === 'in') return dep;
        if (walletFilter === 'out') return !dep && isWalletPay;
        return dep || isWalletPay;
      }),
    [orders, walletFilter]
  );

  const onSaveNewId = (data: SavedIdFormValues) => {
    addSavedId(data);
    resetSavedId({ game: data.game, playerId: '', label: '' });
    showToast('تم حفظ معرّف اللاعب بنجاح');
  };

  const onSaveProfile = (data: ProfileSettingsFormValues) => {
    updateProfile(data);
    setCurrency(data.currency);
    showToast('تم حفظ إعدادات الحساب بنجاح');
  };

  const handleCopyId = async (val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      showToast(`تم نسخ المعرّف: ${val}`);
    } catch {
      showToast(`المعرّف: ${val}`);
    }
  };

  return (
    <div className="py-2">
      <div
        className="d-flex align-items-center justify-content-between flex-wrap gap-3 pb-3 mb-4 border-bottom"
        style={{ borderColor: 'var(--border)' }}
      >
        <div>
          <h1 className="mb-1" style={{ fontSize: '1.45rem' }}>
            لوحة التحكم وحسابي
          </h1>
          <p className="text-secondary mb-0" style={{ fontSize: '0.86rem' }}>
            مرحباً <strong className="text-primary-ink">{profile.name || 'عميل رصيد'}</strong> — إدارة
            رصيدك، طلباتك، ومعرّفات الألعاب المحفوظة.
          </p>
        </div>

        <div className="d-flex align-items-center gap-2 flex-wrap">
          <select
            className="form-select form-select-sm header-currency"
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
          <Link to="/home" className="btn btn-brand btn-sm px-3">
            شحن لعبة أو بطاقة
          </Link>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              closeModal();
              logout();
              showToast('تم تسجيل الخروج بنجاح');
              navigate('/');
            }}
          >
            تسجيل الخروج
          </button>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">رصيد المحفظة الحالي</span>
            <span dir="ltr" className="font-monospace fw-bold text-brand-light fs-4">
              {fmt(balance)}
            </span>
            <span className="text-secondary small">متاح للشحن الفوري بدون رسوم</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">طلبات الشحن والبطاقات</span>
            <span className="font-monospace fw-bold fs-4">{purchases.length}</span>
            <span className="text-secondary small">العمليات المسجلة على هذا الجهاز</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">عمليات إيداع المحفظة</span>
            <span className="font-monospace fw-bold fs-4">{deposits.length}</span>
            <span className="text-secondary small">الحوالات والكروت المطابقة</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">معرّفات الألعاب المحفوظة</span>
            <span className="font-monospace fw-bold fs-4">{savedPlayerIds.length}</span>
            <span className="text-secondary small">جاهزة للنسخ السريع أثناء الطلب</span>
          </div>
        </div>
      </div>

      <Tabs defaultActiveKey="orders" className="raseed-tabs">
        <Tab eventKey="orders" title="أرشيف الطلبات">
          <div className="raseed-panel">
            <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center justify-content-between gap-2 mb-3">
              <h2 className="mb-0" style={{ fontSize: '1.05rem' }}>
                سجل طلبات الشحن والبطاقات
              </h2>
              <input
                type="search"
                className="form-control form-control-sm"
                style={{ maxWidth: '280px' }}
                placeholder="ابحث برقم الطلب أو اللعبة أو المعرف..."
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
              />
            </div>

            {filteredPurchases.length === 0 ? (
              <EmptyState
                className="my-2 py-4"
                title="لا توجد طلبات شحن بعد"
                description="عند تنفيذ أول عملية شحن من المتجر، ستظهر تفاصيلها هنا تلقائياً."
                action={
                  <Link to="/home" className="btn btn-brand btn-sm">
                    تصفح المتجر الآن
                  </Link>
                }
              />
            ) : (
              <div className="table-responsive">
                <table className="raseed-table">
                  <thead>
                    <tr>
                      <th>رقم الطلب</th>
                      <th>الخدمة / اللعبة</th>
                      <th>الباقة</th>
                      <th>المعرّف</th>
                      <th>وسيلة الدفع</th>
                      <th>المبلغ</th>
                      <th>التاريخ</th>
                      <th>تتبع</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPurchases.map((o) => (
                      <tr key={`${o.orderNum}-${o.createdAt || o.date}`}>
                        <td className="font-monospace fw-bold text-accent-light" dir="ltr">
                          {o.orderNum}
                        </td>
                        <td className="fw-semibold">{o.appName}</td>
                        <td>{o.pkgName}</td>
                        <td className="font-monospace" dir="ltr">
                          {o.playerId}
                        </td>
                        <td className="text-secondary">{o.payMethod}</td>
                        <td className="font-monospace fw-bold text-brand-light" dir="ltr">
                          {o.amountDisplay}
                        </td>
                        <td className="text-muted small">{o.date || '—'}</td>
                        <td>
                          <Link
                            to={`/track-order?order=${encodeURIComponent(o.orderNum)}`}
                            className="btn btn-ghost btn-sm"
                          >
                            تتبع
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Tab>

        <Tab eventKey="wallet" title="سجل المحفظة والإيداعات">
          <div className="raseed-panel">
            <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 mb-3">
              <div>
                <h2 className="mb-1" style={{ fontSize: '1.05rem' }}>
                  حركة المحفظة الإلكترونية
                </h2>
                <p className="text-secondary mb-0" style={{ fontSize: '0.82rem' }}>
                  يعرض هذا السجل عمليات شحن المحفظة والمشتريات المدفوعة من الرصيد.
                </p>
              </div>
              <div className="d-flex gap-2">
                {(
                  [
                    { id: 'all', label: 'الكل' },
                    { id: 'in', label: 'إيداعات' },
                    { id: 'out', label: 'مشتريات بالرصيد' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={cn(
                      'btn btn-sm',
                      walletFilter === f.id ? 'btn-brand' : 'btn-ghost'
                    )}
                    onClick={() => setWalletFilter(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {walletLedgerOrders.length === 0 ? (
              <EmptyState
                className="my-2 py-4"
                title="لا توجد حركات مسجلة في المحفظة"
                description="يمكنك شحن محفظتك من الصفحة الرئيسية للمتجر عبر المحافظ اليمنية أو البنوك أو كروت الشحن."
                action={
                  <Link to="/home?open=wallet" className="btn btn-brand btn-sm">
                    الذهاب للمتجر لشحن المحفظة
                  </Link>
                }
              />
            ) : (
              <div className="table-responsive">
                <table className="raseed-table">
                  <thead>
                    <tr>
                      <th>المرجع</th>
                      <th>النوع</th>
                      <th>التفاصيل</th>
                      <th>القناة / المعرف</th>
                      <th>المبلغ</th>
                      <th>التاريخ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {walletLedgerOrders.map((o) => {
                      const dep = isDepositOrder(o);
                      return (
                        <tr key={`${o.orderNum}-${o.createdAt || o.date}`}>
                          <td className="font-monospace fw-bold text-accent-light" dir="ltr">
                            {o.orderNum}
                          </td>
                          <td>
                            <span
                              className="px-2 py-1 rounded-1 fw-bold"
                              style={{
                                fontSize: '0.72rem',
                                background: dep ? 'var(--brand-soft)' : 'var(--accent-soft)',
                                color: dep ? 'var(--brand-light)' : 'var(--accent-light)',
                              }}
                            >
                              {dep ? 'إيداع رصيد' : 'خصم شراء'}
                            </span>
                          </td>
                          <td className="fw-semibold">
                            {dep ? o.pkgName : `${o.appName} — ${o.pkgName}`}
                          </td>
                          <td className="text-secondary small" dir="ltr">
                            {o.playerId}
                          </td>
                          <td
                            className={`font-monospace fw-bold ${dep ? 'text-brand-light' : 'text-accent-light'}`}
                            dir="ltr"
                          >
                            {dep ? o.amountDisplay : `-${o.amountDisplay}`}
                          </td>
                          <td className="text-muted small">{o.date || '—'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Tab>

        <Tab eventKey="ids" title="معرّفات الألعاب المحفوظة">
          <div className="row g-4">
            <div className="col-12 col-lg-4">
              <div className="raseed-panel">
                <h2 className="mb-3" style={{ fontSize: '1.02rem' }}>
                  إضافة معرّف لاعب جديد
                </h2>
                <form onSubmit={handleSavedIdSubmit(onSaveNewId)} noValidate>
                  <div className="mb-3">
                    <label htmlFor="savedGameSelect" className="form-label">
                      اللعبة أو التطبيق
                    </label>
                    <select id="savedGameSelect" className="form-select" {...regSavedId('game')}>
                      {SAVED_GAME_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="savedPlayerIdInput" className="form-label">
                      معرّف اللاعب (ID) أو اسم المستخدم
                    </label>
                    <input
                      id="savedPlayerIdInput"
                      type="text"
                      dir="ltr"
                      className={`form-control font-monospace ${savedIdErrors.playerId ? 'is-invalid' : ''}`}
                      placeholder="مثال: 5128493021"
                      {...regSavedId('playerId')}
                    />
                    {savedIdErrors.playerId && (
                      <div className="invalid-feedback">⚠ {savedIdErrors.playerId.message}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="savedLabelInput" className="form-label">
                      تسمية مميزة (اختياري)
                    </label>
                    <input
                      id="savedLabelInput"
                      type="text"
                      className="form-control"
                      placeholder="مثال: حسابي الرئيسي أو حساب أخي"
                      {...regSavedId('label')}
                    />
                  </div>

                  <button type="submit" className="btn btn-brand w-100">
                    حفظ المعرّف
                  </button>
                </form>
              </div>
            </div>

            <div className="col-12 col-lg-8">
              <div className="raseed-panel h-100">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h2 className="mb-0" style={{ fontSize: '1.02rem' }}>
                    المعرّفات المحفوظة
                  </h2>
                  <span className="text-muted small">اضغط نسخ لاستخدامه فوراً عند الشحن</span>
                </div>

                {savedPlayerIds.length === 0 ? (
                  <EmptyState
                    className="my-2 py-4"
                    title="لم تقم بحفظ أي معرّف بعد"
                    description="احفظ معرّفات ألعابك المفضلة من النموذج المجاور لتجنب إعادة كتابتها في كل مرة."
                  />
                ) : (
                  <div className="row g-3">
                    {savedPlayerIds.map((item) => (
                      <div key={item.id} className="col-12 col-md-6">
                        <div
                          className="glass-card p-3 rounded-2 d-flex flex-column gap-2 h-100"
                        >
                          <div className="d-flex align-items-center justify-content-between gap-2">
                            <strong style={{ fontSize: '0.9rem' }}>{item.game}</strong>
                            {item.label && (
                              <span
                                className="px-2 py-0 rounded-1 text-secondary"
                                style={{ background: 'var(--surface-3)', fontSize: '0.72rem' }}
                              >
                                {item.label}
                              </span>
                            )}
                          </div>

                          <div
                            dir="ltr"
                            className="font-monospace fw-bold text-brand-light p-2 rounded-1 border"
                            style={{
                              background: 'var(--surface)',
                              borderColor: 'var(--border-strong)',
                              borderStyle: 'dashed',
                              userSelect: 'all',
                            }}
                          >
                            {item.playerId}
                          </div>

                          <div className="d-flex gap-2 mt-auto pt-1">
                            <button
                              type="button"
                              className="btn btn-brand btn-sm flex-fill"
                              onClick={() => handleCopyId(item.playerId)}
                            >
                              نسخ المعرّف
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm px-3"
                              onClick={() => {
                                removeSavedId(item.id);
                                showToast('تم حذف المعرّف');
                              }}
                            >
                              حذف
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="settings" title="بيانات الحساب">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-7">
              <div className="raseed-panel">
                <h2 className="mb-3" style={{ fontSize: '1.05rem' }}>
                  إعدادات الحساب والتفضيلات
                </h2>
                <form onSubmit={handleProfileSubmit(onSaveProfile)} noValidate>
                  <div className="row g-3">
                    <div className="col-12 col-sm-6">
                      <label htmlFor="profName" className="form-label">
                        الاسم المعروض
                      </label>
                      <input
                        id="profName"
                        type="text"
                        className={`form-control ${profileErrors.name ? 'is-invalid' : ''}`}
                        placeholder="الاسم الكامل"
                        {...regProfile('name')}
                      />
                      {profileErrors.name && (
                        <div className="invalid-feedback">⚠ {profileErrors.name.message}</div>
                      )}
                    </div>

                    <div className="col-12 col-sm-6">
                      <label htmlFor="profPhone" className="form-label">
                        رقم الواتساب للإشعارات
                      </label>
                      <input
                        id="profPhone"
                        type="tel"
                        dir="ltr"
                        className="form-control"
                        placeholder="7XXXXXXXX أو 05XXXXXXXX"
                        {...regProfile('phone')}
                      />
                    </div>

                    <div className="col-12 col-sm-6">
                      <label htmlFor="profEmail" className="form-label">
                        البريد الإلكتروني
                      </label>
                      <input
                        id="profEmail"
                        type="email"
                        dir="ltr"
                        className={`form-control ${profileErrors.email ? 'is-invalid' : ''}`}
                        placeholder="name@example.com"
                        {...regProfile('email')}
                      />
                      {profileErrors.email && (
                        <div className="invalid-feedback">⚠ {profileErrors.email.message}</div>
                      )}
                    </div>

                    <div className="col-12 col-sm-6">
                      <label htmlFor="profCurrency" className="form-label">
                        العملة الافتراضية
                      </label>
                      <select id="profCurrency" className="form-select" {...regProfile('currency')}>
                        <option value="SAR">ريال سعودي (ر.س)</option>
                        <option value="YER">ريال يمني (ر.ي)</option>
                        <option value="USD">دولار أمريكي ($)</option>
                      </select>
                    </div>

                    <div className="col-12 pt-2 d-flex gap-2 flex-wrap">
                      <button type="submit" className="btn btn-brand px-4">
                        حفظ الإعدادات
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => {
                          closeModal();
                          logout();
                          navigate('/accounts/login');
                        }}
                      >
                        تبديل الحساب
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </Tab>
      </Tabs>
    </div>
  );
}
