import { X } from 'lucide-react';
import { type FormEvent, useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import { ALL_PRODUCTS } from '@/data/catalog';
import { CURRENCY_OPTIONS } from '@/data/exchange-rates';
import { useCurrency } from '@/hooks/useCurrency';
import { generateOrderNumber } from '@/lib/utils';
import type { DisplayCurrency, Order, Package, Product } from '@/schemas';
import { useCartStore } from '@/stores/useCartStore';
import { useCurrencyStore } from '@/stores/useCurrencyStore';
import { useOrderStore } from '@/stores/useOrderStore';
import { useUiStore } from '@/stores/useUiStore';
import { useWalletStore } from '@/stores/useWalletStore';

const FEATURED_WHOLESALE_NAMES = [
  'PUBG Mobile',
  'Free Fire',
  'Call of Duty Mobile',
  'Yalla Ludo',
  'Jawaker',
  'Google Play',
  'PlayStation Store',
  'TikTok Coins',
  'ChatGPT Plus',
  'Telegram Stars',
];

interface WholesaleTableRow {
  key: string;
  product: Product;
  pkg: Package;
  pIdx: number;
  ws: number;
  profit: number;
}

export default function MerchantPage() {
  const { currency, setCurrency, fmt } = useCurrency();
  const discountPct = useCurrencyStore((s) => s.merchantDiscount);
  const balance = useWalletStore((s) => s.balance);
  const deduct = useWalletStore((s) => s.deduct);

  const orders = useOrderStore((s) => s.orders);
  const merchantStats = useOrderStore((s) => s.merchantStats);
  const addOrdersBatch = useOrderStore((s) => s.addOrdersBatch);

  const queue = useCartStore((s) => s.merchantQueue);
  const addToQueue = useCartStore((s) => s.addToMerchantQueue);
  const removeFromQueue = useCartStore((s) => s.removeFromMerchantQueue);
  const clearQueue = useCartStore((s) => s.clearMerchantQueue);

  const showToast = useUiStore((s) => s.showToast);
  const playerInputRef = useRef<HTMLInputElement>(null);

  const catalog = useMemo(() => {
    const featured = FEATURED_WHOLESALE_NAMES.map((name) =>
      ALL_PRODUCTS.find((p) => p.name === name)
    ).filter((p): p is Product => Boolean(p));
    const rest = ALL_PRODUCTS.filter((p) => !FEATURED_WHOLESALE_NAMES.includes(p.name));
    return [...featured, ...rest];
  }, []);

  const [selectedProductId, setSelectedProductId] = useState(catalog[0]?.id || '');
  const [selectedPkgIdx, setSelectedPkgIdx] = useState(0);
  const [playerId, setPlayerId] = useState('');
  const [tableSearch, setTableSearch] = useState('');

  const activeProduct = catalog.find((p) => p.id === selectedProductId) || catalog[0];
  const activePkg = activeProduct?.packages[selectedPkgIdx] || activeProduct?.packages[0];

  const wholesaleOf = useCallback(
    (retailSar: number) => Number((retailSar * (1 - discountPct / 100)).toFixed(2)),
    [discountPct]
  );

  const prevRetail = activePkg?.priceSAR || 0;
  const prevWholesale = wholesaleOf(prevRetail);
  const prevProfit = Math.max(0, prevRetail - prevWholesale);

  const queueTotalCost = queue.reduce((sum, item) => sum + item.wholesaleSar, 0);

  const filteredTableRows = useMemo(() => {
    const q = tableSearch.trim().toLowerCase();
    const rows: WholesaleTableRow[] = [];
    catalog.forEach((prod) => {
      prod.packages.forEach((pkg, pIdx) => {
        if (q && !`${prod.name} ${pkg.name}`.toLowerCase().includes(q)) return;
        const ws = wholesaleOf(pkg.priceSAR);
        rows.push({
          key: `${prod.id}-${pkg.id}`,
          product: prod,
          pkg,
          pIdx,
          ws,
          profit: pkg.priceSAR - ws,
        });
      });
    });
    return rows;
  }, [catalog, tableSearch, wholesaleOf]);

  const merchantOrders = useMemo(
    () => orders.filter((o) => String(o.payMethod || '').includes('بوابة التجار')),
    [orders]
  );

  const handleAddQueue = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = playerId.trim();
    if (!trimmed || !activeProduct || !activePkg) return;
    const ws = wholesaleOf(activePkg.priceSAR);

    addToQueue({
      appName: activeProduct.name,
      pkgName: activePkg.name,
      playerId: trimmed,
      retailSar: activePkg.priceSAR,
      wholesaleSar: ws,
      profitSar: activePkg.priceSAR - ws,
    });

    setPlayerId('');
    showToast('تمت إضافة الطلب لقائمة التنفيذ');
  };

  const handleExecuteBatch = () => {
    if (!queue.length) return;
    if (balance < queueTotalCost) {
      showToast('رصيد المحفظة غير كافٍ لتنفيذ القائمة. يرجى شحن المحفظة أولاً.');
      return;
    }

    const totalProfit = queue.reduce((sum, item) => sum + item.profitSar, 0);
    const now = new Date().toLocaleString('ar-SA');
    const payLabel = `بوابة التجار (خصم ${discountPct}%)`;

    const batchOrders: Order[] = queue.map((item) => {
      const orderNum = generateOrderNumber('#M');
      deduct({
        amountSAR: item.wholesaleSar,
        methodLabel: payLabel,
        details: `${item.appName} — ${item.pkgName}`,
        target: item.playerId,
        localAmount: fmt(item.wholesaleSar),
        orderNum,
        date: now,
      });

      return {
        orderNum,
        appName: item.appName,
        pkgName: item.pkgName,
        playerId: item.playerId,
        payMethod: payLabel,
        amountDisplay: fmt(item.wholesaleSar),
        amountSAR: item.wholesaleSar,
        status: 'completed',
        date: now,
        createdAt: new Date().toISOString(),
      };
    });

    addOrdersBatch(batchOrders, queueTotalCost, totalProfit);
    const count = queue.length;
    clearQueue();
    showToast(`تم تنفيذ ${count} طلب بنجاح من رصيد التاجر`);
  };

  return (
    <div className="py-2">
      <div
        className="d-flex align-items-center justify-content-between flex-wrap gap-3 pb-3 mb-4 border-bottom"
        style={{ borderColor: 'var(--border)' }}
      >
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <h1 className="mb-0" style={{ fontSize: '1.45rem' }}>
              بوابة التجار والموزعين
            </h1>
            <span
              className="px-2 py-1 rounded-1 font-monospace fw-bold text-brand-light"
              style={{
                background: 'var(--brand-soft)',
                border: '1px solid var(--brand-border)',
                fontSize: '0.75rem',
              }}
            >
              خصم الجملة {discountPct}%
            </span>
          </div>
          <p className="text-secondary mb-0" style={{ fontSize: '0.85rem' }}>
            تنفيذ سريع لطلبات العملاء المتعددة بأسعار الجملة وحساب صافي الربح تلقائياً.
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
          <Link to="/accounts/dashboard" className="btn btn-ghost btn-sm">
            حسابي
          </Link>
          <Link to="/" className="btn btn-brand btn-sm">
            المتجر الرئيسي
          </Link>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">رصيد محفظة التاجر</span>
            <span dir="ltr" className="font-monospace fw-bold text-brand-light fs-4">
              {fmt(balance)}
            </span>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">طلبات التجار المنفذة</span>
            <span className="font-monospace fw-bold fs-4">{merchantStats.count}</span>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">إجمالي مبيعات الجملة</span>
            <span dir="ltr" className="font-monospace fw-bold fs-4">
              {fmt(merchantStats.spendSar)}
            </span>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="raseed-panel h-100 d-flex flex-column gap-1">
            <span className="small fw-semibold text-muted">صافي الربح التقديري</span>
            <span dir="ltr" className="font-monospace fw-bold text-accent-light fs-4">
              {fmt(merchantStats.profitSar)}
            </span>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-12 col-lg-5 d-flex flex-column gap-4">
          <div className="raseed-panel">
            <h2 className="mb-3" style={{ fontSize: '1.05rem' }}>
              إضافة طلب سريع لقائمة التنفيذ
            </h2>

            <form onSubmit={handleAddQueue} className="d-flex flex-column gap-3">
              <div>
                <label htmlFor="merchServiceSelect" className="form-label">
                  اللعبة أو الخدمة
                </label>
                <select
                  id="merchServiceSelect"
                  className="form-select"
                  value={activeProduct?.id || ''}
                  onChange={(e) => {
                    setSelectedProductId(e.target.value);
                    setSelectedPkgIdx(0);
                  }}
                >
                  {catalog.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="merchPkgSelect" className="form-label">
                  الباقة (سعر الجملة)
                </label>
                <select
                  id="merchPkgSelect"
                  className="form-select"
                  value={selectedPkgIdx}
                  onChange={(e) => setSelectedPkgIdx(Number(e.target.value))}
                >
                  {activeProduct?.packages.map((p, idx) => (
                    <option key={p.id} value={idx}>
                      {p.name} — {fmt(wholesaleOf(p.priceSAR))}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="merchPlayerInput" className="form-label">
                  معرّف العميل (Player ID / الحساب)
                </label>
                <input
                  ref={playerInputRef}
                  id="merchPlayerInput"
                  type="text"
                  dir="ltr"
                  className="form-control font-monospace"
                  placeholder="مثال: 5128493021"
                  value={playerId}
                  onChange={(e) => setPlayerId(e.target.value)}
                  required
                />
              </div>

              <div
                className="p-2 px-3 rounded border"
                style={{ background: 'var(--surface-2)', borderColor: 'var(--border)', fontSize: '0.8rem' }}
              >
                <div className="d-flex justify-content-between mb-1">
                  <span className="text-secondary">سعر البيع للعميل (التجزئة):</span>
                  <strong dir="ltr" className="font-monospace">
                    {fmt(prevRetail)}
                  </strong>
                </div>
                <div className="d-flex justify-content-between mb-1">
                  <span className="text-secondary">التكلفة عليك (الجملة):</span>
                  <strong dir="ltr" className="font-monospace text-brand-light">
                    {fmt(prevWholesale)}
                  </strong>
                </div>
                <div className="d-flex justify-content-between pt-1 border-top" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-secondary">صافي ربحك في الطلب:</span>
                  <strong dir="ltr" className="font-monospace text-accent-light">
                    +{fmt(prevProfit)}
                  </strong>
                </div>
              </div>

              <button type="submit" className="btn btn-brand w-100">
                إضافة لقائمة التنفيذ
              </button>
            </form>
          </div>

          <div className="raseed-panel">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h2 className="mb-0" style={{ fontSize: '1.02rem' }}>
                قائمة التنفيذ السريع ({queue.length})
              </h2>
              {queue.length > 0 && (
                <button type="button" className="btn btn-ghost btn-sm" onClick={clearQueue}>
                  إفراغ
                </button>
              )}
            </div>

            {queue.length === 0 ? (
              <div className="text-muted small text-center py-2">
                القائمة فارغة — أضف طلبات العملاء أعلاه.
              </div>
            ) : (
              <div className="d-flex flex-column gap-2 mb-3">
                {queue.map((item) => (
                  <div
                    key={item.id}
                    className="d-flex align-items-center justify-content-between gap-2 p-2 px-3 rounded-2 border"
                    style={{ background: 'var(--surface-2)', borderColor: 'var(--border)', fontSize: '0.82rem' }}
                  >
                    <div className="min-w-0">
                      <div className="fw-semibold text-truncate">
                        {item.appName} — {item.pkgName}
                      </div>
                      <div className="text-muted font-monospace small" dir="ltr">
                        {item.playerId}
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-2 flex-shrink-0">
                      <strong dir="ltr" className="font-monospace text-brand-light">
                        {fmt(item.wholesaleSar)}
                      </strong>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm p-1"
                        style={{ minHeight: 28, width: 28 }}
                        aria-label="إزالة"
                        onClick={() => removeFromQueue(item.id)}
                      >
                        <X size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-3 border-top" style={{ borderColor: 'var(--border)' }}>
              <div className="d-flex justify-content-between align-items-center mb-2 small">
                <span className="text-secondary">إجمالي التكلفة المطلوبة:</span>
                <strong dir="ltr" className="font-monospace text-brand-light fs-6">
                  {fmt(queueTotalCost)}
                </strong>
              </div>
              <button
                type="button"
                className="btn btn-brand w-100"
                disabled={queue.length === 0}
                onClick={handleExecuteBatch}
              >
                تنفيذ جميع الطلبات دفعة واحدة
              </button>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-7">
          <div className="raseed-panel h-100">
            <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center justify-content-between gap-2 mb-3">
              <h2 className="mb-0" style={{ fontSize: '1.05rem' }}>
                جدول أسعار الجملة والهوامش
              </h2>
              <input
                type="search"
                className="form-control form-control-sm"
                style={{ maxWidth: '250px' }}
                placeholder="ابحث عن لعبة أو باقة..."
                value={tableSearch}
                onChange={(e) => setTableSearch(e.target.value)}
              />
            </div>

            <div className="table-responsive" style={{ maxHeight: '560px', overflowY: 'auto' }}>
              <table className="raseed-table">
                <thead>
                  <tr>
                    <th>الخدمة والباقة</th>
                    <th>التجزئة</th>
                    <th>سعر الجملة</th>
                    <th>ربحك</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTableRows.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center text-muted py-4">
                        لا توجد نتائج مطابقة.
                      </td>
                    </tr>
                  ) : (
                    filteredTableRows.map((row) => (
                      <tr key={row.key}>
                        <td>
                          <div className="fw-semibold">{row.product.name}</div>
                          <div className="text-muted small">{row.pkg.name}</div>
                        </td>
                        <td className="font-monospace text-secondary" dir="ltr">
                          {fmt(row.pkg.priceSAR)}
                        </td>
                        <td className="font-monospace fw-bold text-brand-light" dir="ltr">
                          {fmt(row.ws)}
                        </td>
                        <td>
                          <span
                            className="px-2 py-0 rounded-1 font-monospace fw-bold text-brand-light"
                            style={{
                              background: 'var(--brand-soft)',
                              border: '1px solid var(--brand-border)',
                              fontSize: '0.74rem',
                            }}
                            dir="ltr"
                          >
                            +{fmt(row.profit)}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => {
                              setSelectedProductId(row.product.id);
                              setSelectedPkgIdx(row.pIdx);
                              playerInputRef.current?.focus();
                            }}
                          >
                            اختيار
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="raseed-panel">
        <h2 className="mb-3" style={{ fontSize: '1.05rem' }}>
          آخر طلبات بوابة التجار
        </h2>
        {merchantOrders.length === 0 ? (
          <EmptyState
            className="my-2 py-4"
            title="لم يتم تنفيذ طلبات من بوابة التجار بعد"
          />
        ) : (
          <div className="table-responsive">
            <table className="raseed-table">
              <thead>
                <tr>
                  <th>رقم الطلب</th>
                  <th>الخدمة</th>
                  <th>الباقة</th>
                  <th>معرّف العميل</th>
                  <th>التكلفة (الجملة)</th>
                  <th>التاريخ</th>
                </tr>
              </thead>
              <tbody>
                {merchantOrders.slice(0, 15).map((o) => (
                  <tr key={`${o.orderNum}-${o.createdAt || o.date}`}>
                    <td className="font-monospace fw-bold text-accent-light" dir="ltr">
                      {o.orderNum}
                    </td>
                    <td className="fw-semibold">{o.appName}</td>
                    <td>{o.pkgName}</td>
                    <td className="font-monospace" dir="ltr">
                      {o.playerId}
                    </td>
                    <td className="font-monospace fw-bold text-brand-light" dir="ltr">
                      {o.amountDisplay}
                    </td>
                    <td className="text-muted small">{o.date || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
