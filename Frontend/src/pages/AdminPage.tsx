import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';
import { type FormEvent, useEffect, useMemo, useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import { cn } from '@/lib/utils';
import {
  type AdminSettingsFormInput,
  type AdminSettingsFormValues,
  AdminSettingsSchema,
  type Order,
  type OrderStatus,
} from '@/schemas';
import { useCurrencyStore } from '@/stores/useCurrencyStore';
import { useOrderStore } from '@/stores/useOrderStore';
import { useUiStore } from '@/stores/useUiStore';
import { useWalletStore } from '@/stores/useWalletStore';

export default function AdminPage() {
  const showToast = useUiStore((s) => s.showToast);

  const adminPin = useCurrencyStore((s) => s.adminPin);
  const storeName = useCurrencyStore((s) => s.storeName);
  const whatsapp = useCurrencyStore((s) => s.whatsapp);
  const rateSar = useCurrencyStore((s) => s.rateSar);
  const rateUsdYer = useCurrencyStore((s) => s.rateUsdYer);
  const merchantDiscount = useCurrencyStore((s) => s.merchantDiscount);
  const paymentAccounts = useCurrencyStore((s) => s.paymentAccounts);
  const updateStoreSettings = useCurrencyStore((s) => s.updateStoreSettings);
  const updatePaymentAccounts = useCurrencyStore((s) => s.updatePaymentAccounts);

  const balance = useWalletStore((s) => s.balance);
  const usedTxnIds = useWalletStore((s) => s.usedTxnIds);
  const adjustBalance = useWalletStore((s) => s.adjustBalance);
  const removeUsedTxn = useWalletStore((s) => s.removeUsedTxn);
  const clearUsedTxns = useWalletStore((s) => s.clearUsedTxns);

  const orders = useOrderStore((s) => s.orders);
  const orderStatuses = useOrderStore((s) => s.orderStatuses);
  const updateOrderStatus = useOrderStore((s) => s.updateOrderStatus);

  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem('raseed-admin-unlocked') === '1';
    } catch {
      return false;
    }
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const [orderFilter, setOrderFilter] = useState<'all' | 'deposits' | 'purchases'>('all');
  const [orderSearch, setOrderSearch] = useState('');
  const [walletAdjustAmt, setWalletAdjustAmt] = useState('');
  const [accountsForm, setAccountsForm] = useState<Record<string, string>>(() => paymentAccounts);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AdminSettingsFormInput, unknown, AdminSettingsFormValues>({
    resolver: zodResolver(AdminSettingsSchema),
    defaultValues: {
      storeName,
      whatsapp,
      rateSar,
      rateUsd: rateUsdYer,
      merchantDiscount,
      newPin: '',
    },
  });

  useEffect(() => {
    reset({
      storeName,
      whatsapp,
      rateSar,
      rateUsd: rateUsdYer,
      merchantDiscount,
      newPin: '',
    });
  }, [storeName, whatsapp, rateSar, rateUsdYer, merchantDiscount, reset]);

  const isDepositOrder = (o: Order) =>
    String(o.orderNum || '').startsWith('#DEP') || String(o.appName || '').includes('شحن محفظة');

  const depositsCount = useMemo(() => orders.filter(isDepositOrder).length, [orders]);

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders.filter((o) => {
      const dep = isDepositOrder(o);
      if (orderFilter === 'deposits' && !dep) return false;
      if (orderFilter === 'purchases' && dep) return false;
      if (!q) return true;
      return `${o.orderNum} ${o.appName} ${o.pkgName} ${o.playerId} ${o.payMethod}`
        .toLowerCase()
        .includes(q);
    });
  }, [orders, orderFilter, orderSearch]);

  const handlePinSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pinInput.trim() === adminPin) {
      setPinError(false);
      setUnlocked(true);
      try {
        sessionStorage.setItem('raseed-admin-unlocked', '1');
      } catch {
        // Ignore storage error
      }
    } else {
      setPinError(true);
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setPinInput('');
    try {
      sessionStorage.removeItem('raseed-admin-unlocked');
    } catch {
      // Ignore storage error
    }
  };

  const onSaveSettings = (data: AdminSettingsFormValues) => {
    updateStoreSettings({
      storeName: data.storeName,
      whatsapp: data.whatsapp,
      rateSar: data.rateSar,
      rateUsdYer: data.rateUsd,
      merchantDiscount: data.merchantDiscount,
      newPin: data.newPin,
    });
    showToast('تم حفظ الإعدادات وأسعار الصرف بنجاح');
  };

  const handleSaveAccounts = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updatePaymentAccounts(accountsForm);
    showToast('تم تحديث أرقام حسابات الدفع بنجاح');
  };

  const handleAdjustWallet = (sign: 1 | -1) => {
    const amt = Number(walletAdjustAmt);
    if (!amt || amt <= 0) return;
    adjustBalance(sign * amt);
    setWalletAdjustAmt('');
    const next = Math.max(0, balance + sign * amt);
    showToast(`تم تحديث الرصيد إلى ${next.toFixed(2)} ر.س`);
  };

  if (!unlocked) {
    return (
      <div className="d-flex justify-content-center py-5">
        <section className="auth-card" style={{ maxWidth: '400px' }}>
          <h1 className="mb-1 text-center" style={{ fontSize: '1.3rem' }}>
            لوحة إدارة المتجر
          </h1>
          <p className="text-secondary text-center mb-4" style={{ fontSize: '0.84rem' }}>
            أدخل رمز الدخول (PIN) للوصول إلى إعدادات الصرف والطلبات وحسابات الدفع.
          </p>

          <form onSubmit={handlePinSubmit}>
            <div className="mb-3">
              <label htmlFor="adminPinInput" className="form-label">
                رمز الدخول (PIN)
              </label>
              <input
                id="adminPinInput"
                type="password"
                inputMode="numeric"
                dir="ltr"
                className={`form-control font-monospace text-center ${pinError ? 'is-invalid' : ''}`}
                placeholder="••••"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (pinError) setPinError(false);
                }}
                autoComplete="off"
                required
              />
              {pinError && <div className="invalid-feedback">⚠ رمز الدخول غير صحيح.</div>}
            </div>

            <button type="submit" className="btn btn-brand w-100">
              دخول لوحة الإدارة
            </button>
          </form>

          <p className="text-muted text-center mt-3 mb-0" style={{ fontSize: '0.76rem' }}>
            الرمز الافتراضي لأول تشغيل: <code dir="ltr">1234</code> (يمكن تغييره من الإعدادات)
          </p>
        </section>
      </div>
    );
  }

  return (
    <div className="py-2">
      <div
        className="d-flex align-items-center justify-content-between flex-wrap gap-3 pb-3 mb-4 border-bottom"
        style={{ borderColor: 'var(--border)' }}
      >
        <div>
          <h1 className="mb-1" style={{ fontSize: '1.45rem' }}>
            لوحة إدارة منصة رصيد
          </h1>
          <p className="text-secondary mb-0" style={{ fontSize: '0.85rem' }}>
            إدارة الطلبات، أسعار الصرف اليومية، حسابات الدفع، ونسبة خصم التجار.
          </p>
        </div>
        <div className="d-flex align-items-center gap-2 flex-wrap">
          <Link to="/merchant" className="btn btn-ghost btn-sm">
            بوابة التجار
          </Link>
          <Link to="/" className="btn btn-ghost btn-sm">
            معاينة المتجر
          </Link>
          <button type="button" className="btn btn-brand btn-sm" onClick={handleLock}>
            قفل الجلسة
          </button>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">إجمالي الطلبات</span>
            <span className="font-monospace fw-bold fs-4">{orders.length}</span>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">عمليات الإيداع</span>
            <span className="font-monospace fw-bold text-brand-light fs-4">{depositsCount}</span>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">سعر الصرف الحالي</span>
            <span dir="ltr" className="font-monospace fw-bold" style={{ fontSize: '1rem' }}>
              1$ = {Number(rateSar).toFixed(2)} SAR • {rateUsdYer} YER
            </span>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">خصم التجار (الجملة)</span>
            <span className="font-monospace fw-bold text-brand-light fs-4">{merchantDiscount}%</span>
          </div>
        </div>
      </div>

      <Tabs defaultActiveKey="orders" className="raseed-tabs">
        <Tab eventKey="orders" title="الطلبات والإيداعات">
          <div className="raseed-panel">
            <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center justify-content-between gap-2 mb-3">
              <div className="d-flex gap-2 flex-wrap">
                {(
                  [
                    { id: 'all', label: 'الكل' },
                    { id: 'deposits', label: 'الإيداعات فقط' },
                    { id: 'purchases', label: 'طلبات الشحن' },
                  ] as const
                ).map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    className={cn(
                      'btn btn-sm',
                      orderFilter === btn.id ? 'btn-brand' : 'btn-ghost'
                    )}
                    onClick={() => setOrderFilter(btn.id)}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
              <input
                type="search"
                className="form-control form-control-sm"
                style={{ maxWidth: '280px' }}
                placeholder="بحث برقم الطلب، المعرف، أو الوسيلة..."
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
              />
            </div>

            {filteredOrders.length === 0 ? (
              <EmptyState
                className="my-2 py-4"
                title="لا توجد عمليات مطابقة"
                description="ستظهر هنا كافة عمليات الشحن والإيداع المسجلة في المتجر وبوابة التجار."
              />
            ) : (
              <div className="table-responsive">
                <table className="raseed-table">
                  <thead>
                    <tr>
                      <th>المرجع</th>
                      <th>النوع</th>
                      <th>الخدمة / الباقة</th>
                      <th>المعرّف / رقم الحوالة</th>
                      <th>وسيلة الدفع</th>
                      <th>المبلغ</th>
                      <th>الحالة</th>
                      <th>إجراء</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((o) => {
                      const dep = isDepositOrder(o);
                      const st: OrderStatus = orderStatuses[o.orderNum] || o.status || 'completed';
                      const labelMap: Record<OrderStatus, string> = {
                        completed: 'مكتمل',
                        pending: 'قيد المراجعة',
                        rejected: 'مرفوض',
                      };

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
                              {dep ? 'إيداع' : 'شحن'}
                            </span>
                          </td>
                          <td>
                            <div className="fw-semibold">{o.appName}</div>
                            <div className="text-muted small">{o.pkgName}</div>
                          </td>
                          <td className="font-monospace small" dir="ltr">
                            {o.playerId}
                          </td>
                          <td className="text-secondary small">{o.payMethod}</td>
                          <td className="font-monospace fw-bold text-brand-light" dir="ltr">
                            {o.amountDisplay}
                          </td>
                          <td>
                            <span className="small fw-bold">
                              {labelMap[st] || 'مكتمل'}
                            </span>
                          </td>
                          <td>
                            <select
                              className="form-select form-select-sm"
                              style={{ minWidth: '125px' }}
                              value={st}
                              aria-label={`تغيير حالة الطلب ${o.orderNum}`}
                              onChange={(e) => {
                                updateOrderStatus(o.orderNum, e.target.value as OrderStatus);
                                showToast(`تم تحديث حالة العملية ${o.orderNum}`);
                              }}
                            >
                              <option value="completed">اعتماد / مكتمل</option>
                              <option value="pending">قيد المراجعة</option>
                              <option value="rejected">مرفوض</option>
                            </select>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Tab>

        <Tab eventKey="fx" title="أسعار الصرف والإعدادات">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <div className="raseed-panel">
                <h2 className="mb-3" style={{ fontSize: '1.05rem' }}>
                  الإعدادات العامة وأسعار الصرف
                </h2>
                <form onSubmit={handleSubmit(onSaveSettings)} noValidate>
                  <div className="row g-3">
                    <div className="col-12 col-sm-6">
                      <label htmlFor="admStoreName" className="form-label">
                        اسم المتجر
                      </label>
                      <input
                        id="admStoreName"
                        type="text"
                        className={`form-control ${errors.storeName ? 'is-invalid' : ''}`}
                        {...register('storeName')}
                      />
                      {errors.storeName && (
                        <div className="invalid-feedback">⚠ {errors.storeName.message}</div>
                      )}
                    </div>

                    <div className="col-12 col-sm-6">
                      <label htmlFor="admWhatsapp" className="form-label">
                        رقم واتساب الدعم (بدون +)
                      </label>
                      <input
                        id="admWhatsapp"
                        type="text"
                        dir="ltr"
                        className={`form-control font-monospace ${errors.whatsapp ? 'is-invalid' : ''}`}
                        {...register('whatsapp')}
                      />
                      {errors.whatsapp && (
                        <div className="invalid-feedback">⚠ {errors.whatsapp.message}</div>
                      )}
                    </div>

                    <div className="col-12 col-sm-4">
                      <label htmlFor="admRateSar" className="form-label">
                        1 USD مقابل ر.س (SAR)
                      </label>
                      <input
                        id="admRateSar"
                        type="number"
                        step="0.01"
                        dir="ltr"
                        className={`form-control font-monospace ${errors.rateSar ? 'is-invalid' : ''}`}
                        {...register('rateSar')}
                      />
                    </div>

                    <div className="col-12 col-sm-4">
                      <label htmlFor="admRateYer" className="form-label">
                        1 USD مقابل ر.ي (YER)
                      </label>
                      <input
                        id="admRateYer"
                        type="number"
                        step="1"
                        dir="ltr"
                        className={`form-control font-monospace ${errors.rateUsd ? 'is-invalid' : ''}`}
                        {...register('rateUsd')}
                      />
                    </div>

                    <div className="col-12 col-sm-4">
                      <label htmlFor="admMerchantDiscount" className="form-label">
                        خصم بوابة التجار (%)
                      </label>
                      <input
                        id="admMerchantDiscount"
                        type="number"
                        step="0.5"
                        dir="ltr"
                        className={`form-control font-monospace ${errors.merchantDiscount ? 'is-invalid' : ''}`}
                        {...register('merchantDiscount')}
                      />
                    </div>

                    <div className="col-12 pt-2 border-top" style={{ borderColor: 'var(--border)' }}>
                      <label htmlFor="admNewPin" className="form-label">
                        تغيير رمز الدخول (PIN) — اتركه فارغاً للإبقاء على الحالي
                      </label>
                      <input
                        id="admNewPin"
                        type="password"
                        inputMode="numeric"
                        dir="ltr"
                        className={`form-control font-monospace ${errors.newPin ? 'is-invalid' : ''}`}
                        placeholder="أدخل رمزاً جديداً (4 أرقام على الأقل)"
                        autoComplete="new-password"
                        {...register('newPin')}
                      />
                      {errors.newPin && (
                        <div className="invalid-feedback">⚠ {errors.newPin.message}</div>
                      )}
                    </div>

                    <div className="col-12 pt-1">
                      <button type="submit" className="btn btn-brand px-4">
                        حفظ الإعدادات وأسعار الصرف
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="accounts" title="حسابات الدفع والإيداع">
          <div className="raseed-panel">
            <h2 className="mb-3" style={{ fontSize: '1.05rem' }}>
              إدارة حسابات الدفع والإيداع المعتمدة
            </h2>
            <form onSubmit={handleSaveAccounts}>
              <div className="row g-3">
                <div className="col-12">
                  <strong className="small text-brand-light">الجمهورية اليمنية (المحافظ والبنوك)</strong>
                </div>

                {[
                  { key: 'jaib', label: 'محفظة جيب (Jaib)' },
                  { key: 'onecash', label: 'محفظة ون كاش (OneCash)' },
                  { key: 'floosak', label: 'محفظة فلوسك (Floosak)' },
                  { key: 'jawali', label: 'محفظة جوالي (Jawali)' },
                  { key: 'kuraimi', label: 'مصرف الكريمي (حساب مميز)' },
                  { key: 'qutaibi', label: 'مصرف القطيبي' },
                ].map((field) => (
                  <div key={field.key} className="col-12 col-md-4">
                    <label htmlFor={`acc-${field.key}`} className="form-label">
                      {field.label}
                    </label>
                    <input
                      id={`acc-${field.key}`}
                      type="text"
                      dir="ltr"
                      className="form-control font-monospace"
                      value={accountsForm[field.key] || ''}
                      onChange={(e) =>
                        setAccountsForm((prev) => ({ ...prev, [field.key]: e.target.value }))
                      }
                    />
                  </div>
                ))}

                <div className="col-12 pt-2 border-top" style={{ borderColor: 'var(--border)' }}>
                  <strong className="small text-brand-light">السعودية ودول الخليج والدولي</strong>
                </div>

                {[
                  { key: 'rajhi', label: 'مصرف الراجحي (IBAN)' },
                  { key: 'alinma', label: 'بنك الإنماء (IBAN)' },
                  { key: 'binance', label: 'Binance Pay ID' },
                  { key: 'binanceUsdt', label: 'عنوان USDT (TRC-20)' },
                ].map((field) => (
                  <div key={field.key} className="col-12 col-md-6">
                    <label htmlFor={`acc-${field.key}`} className="form-label">
                      {field.label}
                    </label>
                    <input
                      id={`acc-${field.key}`}
                      type="text"
                      dir="ltr"
                      className="form-control font-monospace"
                      value={accountsForm[field.key] || ''}
                      onChange={(e) =>
                        setAccountsForm((prev) => ({ ...prev, [field.key]: e.target.value }))
                      }
                    />
                  </div>
                ))}

                <div className="col-12 pt-2">
                  <button type="submit" className="btn btn-brand px-4">
                    حفظ حسابات الدفع
                  </button>
                </div>
              </div>
            </form>
          </div>
        </Tab>

        <Tab eventKey="tools" title="المحفظة وسجل الحوالات">
          <div className="row g-4">
            <div className="col-12 col-lg-5">
              <div className="raseed-panel h-100">
                <h2 className="mb-2" style={{ fontSize: '1.02rem' }}>
                  تعديل رصيد المحفظة يدوياً
                </h2>
                <p className="text-secondary small mb-3">
                  الرصيد الحالي في المتصفح:{' '}
                  <strong dir="ltr" className="text-brand-light font-monospace">
                    {balance.toFixed(2)} ر.س
                  </strong>
                </p>
                <div className="d-flex flex-column gap-3">
                  <div>
                    <label htmlFor="admWalletAmount" className="form-label">
                      المبلغ بالريال السعودي (SAR)
                    </label>
                    <input
                      id="admWalletAmount"
                      type="number"
                      step="0.01"
                      dir="ltr"
                      className="form-control font-monospace"
                      placeholder="مثال: 50"
                      value={walletAdjustAmt}
                      onChange={(e) => setWalletAdjustAmt(e.target.value)}
                    />
                  </div>
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-brand flex-fill"
                      onClick={() => handleAdjustWallet(1)}
                    >
                      إضافة للرصيد (+)
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost flex-fill"
                      onClick={() => handleAdjustWallet(-1)}
                    >
                      خصم من الرصيد (-)
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-7">
              <div className="raseed-panel h-100">
                <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                  <h2 className="mb-0" style={{ fontSize: '1.02rem' }}>
                    معرّفات الحوالات المستخدمة (منع التكرار)
                  </h2>
                  {usedTxnIds.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        clearUsedTxns();
                        showToast('تم مسح سجل الحوالات المستخدمة');
                      }}
                    >
                      مسح الكل
                    </button>
                  )}
                </div>

                {usedTxnIds.length === 0 ? (
                  <span className="text-muted small">لا توجد معرّفات حوالات مسجلة حالياً.</span>
                ) : (
                  <div className="d-flex flex-wrap gap-2">
                    {usedTxnIds.map((tx) => (
                      <span
                        key={tx}
                        dir="ltr"
                        className="d-inline-flex align-items-center gap-2 px-2 py-1 rounded-1 border font-monospace text-secondary"
                        style={{ background: 'var(--surface-2)', borderColor: 'var(--border)', fontSize: '0.76rem' }}
                      >
                        <span>{tx}</span>
                        <button
                          type="button"
                          className="border-0 bg-transparent text-danger p-0 fw-bold"
                          aria-label={`حذف ${tx}`}
                          onClick={() => {
                            removeUsedTxn(tx);
                            showToast('تم إزالة المعرّف من السجل');
                          }}
                        >
                          <X size={13} aria-hidden="true" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Tab>
      </Tabs>
    </div>
  );
}
